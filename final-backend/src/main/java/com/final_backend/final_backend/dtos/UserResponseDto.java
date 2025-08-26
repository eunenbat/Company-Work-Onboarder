package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Team;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@Getter
@Setter
public class UserResponseDto {
    private Long id;
    private String username;
    private String firstName;
    private String lastName;
    private String email;
    private boolean active;
    private boolean admin;
    private String status;
//    private List<Team> teams;
//    private List<Announcement> announcements;
//    private List<Company> companies;
    private String person;
}
