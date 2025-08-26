package com.final_backend.final_backend.services.impl;

import java.util.List;

import com.final_backend.final_backend.dtos.CompanyRequestDto;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.mappers.CompanyMapper;
import com.final_backend.final_backend.repositories.CompanyRepository;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.CompanyResponseDto;
import com.final_backend.final_backend.services.CompanyService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final CompanyMapper companyMapper;

	@Override
	public List<CompanyResponseDto> getCompaniesByUser(Long userId) {
        List<Company> companies = companyRepository.findByUsers_Id(userId);
        return companyMapper.entitiesToDtos(companies);
//        return companies.stream()
//                .map(companyMapper::entityToDto)
//                .toList();
    }

    @Override
    public CompanyResponseDto createCompany(CompanyRequestDto companyRequestDto) {
        Company company = new Company();
        company.setName(companyRequestDto.getName());
        company.setDescription(companyRequestDto.getDescription());
        return companyMapper.entityToDto(companyRepository.saveAndFlush(company));
    }

    @Override
    public List<CompanyResponseDto> getAllCompanies() {
        return companyMapper.entitiesToDtos(companyRepository.findAll());
    }
}