package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.UserRequestDto;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import com.final_backend.final_backend.dtos.UserResponseDto;
import com.final_backend.final_backend.entities.User;

@Mapper(componentModel = "spring") 
public interface UserMapper {
    UserResponseDto entityToDto(User entity);
    User requestDtoToEntity(UserRequestDto userRequestDto);
}