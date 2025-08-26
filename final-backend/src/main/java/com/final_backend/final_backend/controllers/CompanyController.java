package com.final_backend.final_backend.controllers;

import com.final_backend.final_backend.services.CompanyService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.final_backend.final_backend.dtos.CompanyResponseDto;
import com.final_backend.final_backend.services.UserService;

import lombok.RequiredArgsConstructor;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/company")
public class CompanyController {
    private final CompanyService companyService;

    @GetMapping("/user/{userId}")
    public List<CompanyResponseDto> getCompaniesByUser(@PathVariable Long userId) {
        return companyService.getCompaniesByUser(userId);
    }
}