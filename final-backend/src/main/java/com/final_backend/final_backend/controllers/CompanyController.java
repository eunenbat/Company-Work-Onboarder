package com.final_backend.final_backend.controllers;

import com.final_backend.final_backend.dtos.CompanyRequestDto;
import com.final_backend.final_backend.services.CompanyService;
import org.springframework.web.bind.annotation.*;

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

    @PostMapping
    public CompanyResponseDto createCompany(@RequestBody CompanyRequestDto companyRequestDto) {
        return companyService.createCompany(companyRequestDto);
    }

    @GetMapping
    public List<CompanyResponseDto> getAllCompanies() {
        return companyService.getAllCompanies();
    }
}