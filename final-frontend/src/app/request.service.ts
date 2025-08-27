import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>
type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

export type RequestMethod = "GET" | "POST";

export interface RequestOptions {
    url: string;
    method?: RequestMethod;
    headers?: { [key: string]: string };
    body?: string;
}

@Injectable({
    providedIn: 'root'
})
export class RequestService {
    static DEFAULT_OPTIONS = {
        method: "GET",
        headers: {}
    };

    constructor(private messageService: MessageService) {
        window.addEventListener('unhandledrejection', this.onUnhandledPromise.bind(this));
        window.addEventListener('rejectionhandled', this.onRejectionHandled.bind(this));
    }

    ngOnDestroy() {
        // TODO: Can't unregister a bound method
        window.removeEventListener('unhandledrejection', this.onUnhandledPromise);
    }

    private onRejectionHandled() {}

    private onUnhandledPromise(e: PromiseRejectionEvent) {
        if (e.reason instanceof RequestException) {
            if (e.reason.service !== this || e.reason.handled) {
                return;
            }

            // Handle the unhandled failure
            e.reason.handled = true;
            this.messageService.add({ severity: 'error', summary: 'Request Failure', detail: e.reason.error.message });
        }
    }

    request(options: RequestOptions): Promise<Response>;
    request(url: string, options?: PartialBy<RequestOptions, 'url'>): Promise<Response>;
    request(param1: RequestOptions | string, param2?: RequestOptions): Promise<Response> {
        const options: RequestOptions = Object.assign({
            url: param1,
            ...RequestService.DEFAULT_OPTIONS
        } as RequestOptions, typeof param1 == 'string' ? {} : param1);

        return fetch(options.url, options)
            .catch(err => {
                // throw new (<any>MyError)('asdf');
                throw new RequestException(this, options, err);
                // throw err;
            })
            .then(resp => {
                return resp;
                // return new Promise<Response>(() => {
                //     if (resp.status < 200 || resp.status >= 300) {
                //         throw 'Invalid Status';
                //     }

                //     return resp;
                // }).catch(err => {
                //     throw new RequestException(this, options, err, resp);
                // });
            });
    }
}

// function RequestException(this: any, service: RequestService, request: RequestOptions, error: Error, response: Response) {
//     const instance = Reflect.construct(Error, error.message);

//     Object.defineProperty(instance, 'name', {
//         enumerable: false,
//         writable: false,
//         value: 'RequestException'
//     });

//     Object.defineProperty(instance, 'service', {
//         enumerable: false,
//         writable: false,
//         value: service
//     });

//     Object.defineProperty(instance, 'request', {
//         enumerable: false,
//         writable: false,
//         value: request
//     });

//     Object.defineProperty(instance, 'error', {
//         enumerable: false,
//         writable: false,
//         value: error
//     });

//     Object.defineProperty(instance, 'response', {
//         enumerable: false,
//         writable: false,
//         value: response
//     });

//     Reflect.setPrototypeOf(instance, Reflect.getPrototypeOf(this));
//     return instance;
// }
// RequestException.prototype = Object.create(Error.prototype, {
//     constructor: {
//         value: Error,
//         enumerable: false,
//         writable: true,
//         configurable: true
//     }
// });
// Reflect.setPrototypeOf(RequestException, Error);

export class RequestException extends Error {
    public __proto__: Error;

    public handled: boolean = false;

    constructor(
        private _service: RequestService,
        private _request: RequestOptions,
        private _error: Error,
        private _response?: Response
    ) {
        const trueProto = new.target.prototype;
        super(_error.message);
        this.__proto__ = trueProto;

        this.name = 'RequestException';
    }

    get service() {
        return this._service;
    }

    get request() {
        return this._request;
    }

    get error() {
        return this._error;
    }

    get response() {
        return this._response;
    }
}