package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Team;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

@Mapper(componentModel = "spring", uses = {UserMapper.class})
public interface TeamMapper {
    @Mapping(target = "projectCount", expression = "java(team.getProjects() != null ? team.getProjects().size() : 0)")
    TeamResponseDto entityToDto(Team team);
    Team requestDtoToEntity(TeamRequestDto teamRequestDto);
    List<TeamResponseDto> entitiesToDtos(List<Team> teams);
}   
