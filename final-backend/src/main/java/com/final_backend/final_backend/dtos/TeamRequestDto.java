package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class TeamRequestDto {
    private String name;
    private String description;
    private List<Long> users;
    private Company company;
    private Long companyId;
}
