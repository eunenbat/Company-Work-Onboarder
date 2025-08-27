package com.final_backend.final_backend.mappers;

import com.final_backend.final_backend.dtos.TeamRequestDto;
import com.final_backend.final_backend.dtos.TeamResponseDto;
import com.final_backend.final_backend.entities.Team;
import com.final_backend.final_backend.entities.User;
import com.final_backend.final_backend.repositories.UserRepository;
import org.mapstruct.Context;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.util.List;

@Mapper(componentModel = "spring", uses = {UserMapper.class})
public interface TeamMapper {

    List<TeamResponseDto> entitiesToDtos(List<Team> teams);
    @Mapping(target = "projectCount", expression = "java(team.getProjects() != null ? team.getProjects().size() : 0)")
    TeamResponseDto entityToDto(Team team);

    @Mapping(target = "users", source = "userIdList", qualifiedByName = "mapUserIdsToUsers")
    Team requestDtoToEntity(TeamRequestDto teamRequestDto, @Context UserRepository userRepository);

    @Named("mapUserIdsToUsers")
    default List<User> mapUserIdsToUsers(List<Long> userIds, @Context UserRepository userRepository) {
        if (userIds == null) return null;
        return userRepository.findAllById(userIds);
    }

}
