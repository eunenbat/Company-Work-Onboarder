package com.final_backend.final_backend.services.impl;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;

import java.util.Optional;

import com.final_backend.final_backend.exceptions.*;
import org.springframework.stereotype.Service;

import com.final_backend.final_backend.dtos.UserRequestDto;
import com.final_backend.final_backend.dtos.UserResponseDto;
import com.final_backend.final_backend.services.UserService;
import com.final_backend.final_backend.repositories.UserRepository;
import com.final_backend.final_backend.mappers.UserMapper;

import com.final_backend.final_backend.repositories.CompanyRepository;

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
        User user = optionalUser.get();
        user.setStatus("JOINED");
        return userMapper.entityToDto(userRepository.saveAndFlush(user));
	}

    @Override
    public List<UserResponseDto> getUsersByCompanyId(Long companyId) {
        Optional<Company> companyOpt = companyRepository.findById(companyId);
        if (companyOpt.isEmpty()) {
            throw new NotFoundException("Company not found.");
        }
        List<User> users = userRepository.findByCompanies(companyOpt.get());
//        List<UserResponseDto> userDtos = new ArrayList<>();
//        for (User user : users) {
//            userDtos.add(userMapper.entityToDto(user));
//        }

        return userMapper.entitiesToDtos(users);
    }


	@Override
	public UserResponseDto createUser(UserRequestDto userRequestDto) {

        User newUser = new User();
        newUser.setUsername(userRequestDto.getUsername());
        newUser.setFirstName(userRequestDto.getFirstName());
        newUser.setLastName(userRequestDto.getLastName());
        newUser.setEmail(userRequestDto.getEmail());
        newUser.setPassword(userRequestDto.getPassword());
        newUser.setActive(true);
        newUser.setAdmin(userRequestDto.isAdmin());
        newUser.setPhone(userRequestDto.getPhone());
//        Set default status
        String status = userRequestDto.getStatus();
        if (status == null || status.trim().isEmpty()) {
            status = "Pending";
        }
        newUser.setStatus(status);

        List<Company> companies = new ArrayList<>();
        Optional<Company> tempCompany = companyRepository.findById(userRequestDto.getCompanyId());
        if (tempCompany.isPresent()) {
            companies.add(tempCompany.get());
        } else {
            throw new NotFoundException("Company not found");
        }
        newUser.setCompanies(companies);

        return userMapper.entityToDto(userRepository.saveAndFlush(newUser));
	}
    
}