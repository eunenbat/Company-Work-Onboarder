package com.final_backend.final_backend.entities;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Company {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false)
    private String name;
    @Column(nullable = false)
    private String description;

//    Relationships

//    announcements
    @OneToMany(mappedBy = "company")
    private List<Announcement> announcements;

//    teams
    @OneToMany(mappedBy = "company")
    private List<Team> teams;

//    users
    @ManyToMany(mappedBy = "companies")
    private List<User> users;
}
