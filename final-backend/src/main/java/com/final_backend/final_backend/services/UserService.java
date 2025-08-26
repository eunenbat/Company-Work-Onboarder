package com.final_backend.final_backend.services;

// /users endpoints
/*
* POST request to users/ - create new user associated with current User's company
* /login - POST with email and password - returns UserResponseDto with profile info
*
* */


import com.final_backend.final_backend.dtos.UserRequestDto;
import com.final_backend.final_backend.dtos.UserResponseDto;

import java.util.List;

public interface UserService {
    UserResponseDto getUserByEmailAndPassword(String username, String password);
    UserResponseDto createUser(UserRequestDto userRequestDto);
    List<UserResponseDto> getUsersByCompanyId(Long companyId);
}
