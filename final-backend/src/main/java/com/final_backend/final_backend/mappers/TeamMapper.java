package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Team;
import org.mapstruct.Mapper;

import java.util.List;

@Mapper(componentModel = "spring")
public interface TeamMapper {
    TeamResponseDto entityToDto(Team team);
    Team requestDtoToEntity(TeamRequestDto teamRequestDto);
    List<TeamResponseDto> entitiesToDtos(List<Team> teams);
}
