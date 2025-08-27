package com.final_backend.final_backend.dtos;

import com.final_backend.final_backend.entities.Team;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class ProjectRequestDto {
    private String name;
    private String description;
    private Long teamId;
    private boolean active;
}
