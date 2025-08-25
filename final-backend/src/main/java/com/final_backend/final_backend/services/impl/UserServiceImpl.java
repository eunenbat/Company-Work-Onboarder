package com.final_backend.final_backend.services.impl;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.UserRequestDto;
import com.final_backend.final_backend.dtos.UserResponseDto;
import com.final_backend.final_backend.services.UserService;
import com.final_backend.final_backend.repositories.UserRepository;
import com.final_backend.final_backend.mappers.UserMapper;

import com.final_backend.final_backend.repositories.CompanyRepository;
import com.final_backend.exceptions.*;

import lombok.RequiredArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    private final CompanyRepository companyRepository;

	@Override
	public UserResponseDto getUserByEmailAndPassword(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmailAndPassword(email, password);
        if (optionalUser.isEmpty()) {
			throw new NotFoundException("User not found.");
		}
        return userMapper.entityToDto(optionalUser.get());
	}

	@Override
	public UserResponseDto createUser(UserRequestDto userRequestDto) {

        User newUser = new User();
        newUser.setUsername(userRequestDto.getUsername());
        newUser.setFirstName(userRequestDto.getFirstName());
        newUser.setLastName(userRequestDto.getLastName());
        newUser.setEmail(userRequestDto.getEmail());
        newUser.setPassword(userRequestDto.getPassword());

        List<Company> companies = new ArrayList<>();
        Optional<Company> tempCompany = companyRepository.findById(userRequestDto.getCompanyId());
        if (tempCompany.isPresent()) {
            Company company = tempCompany.get();
            companies.add(tempCompany.get());
        } else {
            throw new NotFoundException("Company not found");
        }
        newUser.setCompanies(companies);

        return userMapper.entityToDto(newUser);
	}
    
}