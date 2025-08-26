package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.ProjectRequestDto;
import com.final_backend.final_backend.dtos.ProjectResponseDto;
import com.final_backend.final_backend.entities.Project;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface ProjectMapper {
    ProjectResponseDto entityToDto(Project project);
    Project requestDtoToEntity(ProjectRequestDto projectRequestDto);
    List<ProjectResponseDto> entitiesToDtos(List<Project> projects);
}
