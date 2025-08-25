package com.final_backend.final_backend.repositories;

import com.final_backend.final_backend.entities.Company;
import com.final_backend.final_backend.entities.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

//    Not sure what other of the default JPA methods we'll need
    List<User> findAll();
    List<User> findByActiveTrue();

//    Find User by Email and Password
    Optional<User> findByEmailAndPassword(String email, String password);

    List<User> findByCompanies(Company company);


}
