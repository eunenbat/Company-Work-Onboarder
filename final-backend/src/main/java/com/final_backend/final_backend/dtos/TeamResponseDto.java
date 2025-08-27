package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Project;
import com.final_backend.final_backend.entities.User;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@Getter
@Setter
public class TeamResponseDto {
    private Long id;
    private String name;
    private String description;
    private List<UserResponseDto> users;
//    private List<Project> projects;
    private CompanyResponseDto company;
//    TODO: TeamResponseDto should also send back number of projects per team
    private int projectCount;

//    private List<User> users;
}
