package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.CompanyResponseDto;
import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Project;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface CompanyMapper {
    CompanyResponseDto entityToDto(Company company);

    List<CompanyResponseDto> entitiesToDtos(List<Company> all);
}
