package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.Team;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ProjectResponseDto {
    private Long id;
    private String name;
    private String description;
    private boolean active;
//    private List<Team> teams;
//    private List<Announcement> announcements;
//    private List<Company> companies;
}
