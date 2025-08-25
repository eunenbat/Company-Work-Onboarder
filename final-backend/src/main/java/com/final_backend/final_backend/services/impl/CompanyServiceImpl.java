package com.final_backend.final_backend.services.impl;

import java.util.List;

import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.CompanyResponseDto;
import com.final_backend.final_backend.services.CompanyService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

	@Override
	public List<CompanyResponseDto> getCompaniesByUser(Long userId) {
        // TODO Auto-generated method stub
        throw new UnsupportedOperationException("Unimplemented method 'getCompaniesByUser'");
    }
}