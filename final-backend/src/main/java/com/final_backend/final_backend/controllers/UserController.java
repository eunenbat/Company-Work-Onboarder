package com.final_backend.final_backend.controllers;

import com.final_backend.final_backend.dtos.UserRequestDto;
import org.springframework.web.bind.annotation.*;

import com.final_backend.final_backend.dtos.UserResponseDto;
import com.final_backend.final_backend.services.UserService;

import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    @PostMapping("/login")
    public UserResponseDto login(@RequestBody UserRequestDto userRequestDto) {
        return userService.getUserByEmailAndPassword(userRequestDto.getEmail(), userRequestDto.getPassword());
    }

    @PostMapping
    public UserResponseDto createUser(@RequestBody UserRequestDto userRequestDto) {
        return userService.createUser(userRequestDto);
    }

    @GetMapping("/by-company/{companyId}")
    public List<UserResponseDto> getUsersByCompany(@PathVariable Long companyId) {
        return userService.getUsersByCompanyId(companyId);
    }
}