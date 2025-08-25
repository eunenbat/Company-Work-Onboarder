package com.final_backend.final_backend.services;

/*
* /companies endpoints
*
* /companies - GET - returns all companies associated with currentUser
*
*
* */

import com.final_backend.final_backend.dtos.CompanyResponseDto;

import java.util.List;

public interface CompanyService {
    List<CompanyResponseDto> getCompaniesByUser(Long userId);
}
