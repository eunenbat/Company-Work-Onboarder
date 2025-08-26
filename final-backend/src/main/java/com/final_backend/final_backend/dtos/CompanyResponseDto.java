package com.final_backend.final_backend.dtos;


import com.final_backend.final_backend.entities.Announcement;
import com.final_backend.final_backend.entities.Team;
import com.final_backend.final_backend.entities.User;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@Getter
@Setter
public class CompanyResponseDto {
    private long id;
    private String name;
    private String description;
//    private List<Announcement> announcements;
//    private List<Team> teams;
//    private List<User> users;
}
