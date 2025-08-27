package com.final_backend.final_backend;

import com.final_backend.final_backend.entities.*;
import com.final_backend.final_backend.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.sql.Timestamp;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class Seeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    private final TeamRepository teamRepository;
    private final ProjectRepository projectRepository;
    private final AnnouncementRepository announcementRepository;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        // First, check if data already exists to avoid duplicates
        if (userRepository.count() > 0) {
            System.out.println("Database already seeded, skipping...");
            return;
        }

        // Create 4 Users first (they need to exist before we can create relationships)
        List<User> users = createUsers();

        // Create 5 Companies
        List<Company> companies = createCompanies();

        // Create relationships between users and companies
        assignUsersToCompanies(users, companies);

        // Create 3 teams per company (15 total teams)
        List<Team> teams = createTeams(companies);

        // Create relationships between users and teams
        assignUsersToTeams(users, teams);

        // Create 3 projects per team (45 total projects)
        createProjects(teams);

        // Create 3 announcements per company (15 total announcements)
        createAnnouncements(companies, users);

        System.out.println("Database seeding completed successfully!");
    }

    private List<User> createUsers() {
        List<User> users = new ArrayList<>();

        // User 1 - Admin user
        User user1 = new User();
        user1.setUsername("admin");
        user1.setPassword("admin123");
        user1.setFirstName("John");
        user1.setLastName("Administrator");
        user1.setEmail("admin@example.com");
        user1.setPhone("555-0001");
        user1.setActive(true);
        user1.setAdmin(true);
        user1.setStatus("ACTIVE");
        users.add(userRepository.save(user1));

        // User 2 - Regular user
        User user2 = new User();
        user2.setUsername("jdoe");
        user2.setPassword("password123");
        user2.setFirstName("Jane");
        user2.setLastName("Doe");
        user2.setEmail("jane.doe@example.com");
        user2.setPhone("555-0002");
        user2.setActive(true);
        user2.setAdmin(false);
        user2.setStatus("ACTIVE");
        users.add(userRepository.save(user2));

        // User 3 - Regular user
        User user3 = new User();
        user3.setUsername("bsmith");
        user3.setPassword("password123");
        user3.setFirstName("Bob");
        user3.setLastName("Smith");
        user3.setEmail("bob.smith@example.com");
        user3.setPhone("555-0003");
        user3.setActive(true);
        user3.setAdmin(false);
        user3.setStatus("ACTIVE");
        users.add(userRepository.save(user3));

        // User 4 - Inactive user
        User user4 = new User();
        user4.setUsername("awilson");
        user4.setPassword("password123");
        user4.setFirstName("Alice");
        user4.setLastName("Wilson");
        user4.setEmail("alice.wilson@example.com");
        user4.setPhone("555-0004");
        user4.setActive(false);
        user4.setAdmin(false);
        user4.setStatus("INACTIVE");
        users.add(userRepository.save(user4));


        // all for same company
        // User 5
        User user5 = new User();
        user5.setUsername("batman");
        user5.setPassword("pass");
        user5.setFirstName("Bruce");
        user5.setLastName("Wayne");
        user5.setEmail("bruce@example.com");
        user5.setPhone("555-0004-1111");
        user5.setActive(true);
        user5.setAdmin(false);
        user5.setStatus("ACTIVE");
        users.add(userRepository.save(user5));
        
        User user6 = new User();
        user6.setUsername("static");
        user6.setPassword("pass");
        user6.setFirstName("Wayne");
        user6.setLastName("Static");
        user6.setEmail("wayne@example.com");
        user6.setPhone("555-0004-1111");
        user6.setActive(true);
        user6.setAdmin(false);
        user6.setStatus("ACTIVE");
        users.add(userRepository.save(user6));
        
        User user7 = new User();
        user7.setUsername("ohno");
        user7.setPassword("pass");
        user7.setFirstName("Johnny");
        user7.setLastName("Rotten");
        user7.setEmail("eleven@example.com");
        user7.setPhone("555-0004-1111");
        user7.setActive(true);
        user7.setAdmin(false);
        user7.setStatus("ACTIVE");
        users.add(userRepository.save(user7));
        
        User user8 = new User();
        user8.setUsername("martha420");
        user8.setPassword("pass");
        user8.setFirstName("Martha");
        user8.setLastName("Stewart");
        user8.setEmail("straightojail@example.com");
        user8.setPhone("555-0004-1111");
        user8.setActive(true);
        user8.setAdmin(false);
        user8.setStatus("ACTIVE");
        users.add(userRepository.save(user8));
        
        User user9 = new User();
        user9.setUsername("wurstnightmare");
        user9.setPassword("pass");
        user9.setFirstName("Gordon");
        user9.setLastName("Ramsay");
        user9.setEmail("kitchy@example.com");
        user9.setPhone("555-0004-1111");
        user9.setActive(true);
        user9.setAdmin(false);
        user9.setStatus("ACTIVE");
        users.add(userRepository.save(user9));
        
         User user10 = new User();
         user10.setUsername("spidey");
         user10.setPassword("pass");
         user10.setFirstName("Peter");
         user10.setLastName("Parker");
         user10.setEmail("webby@example.com");
         user10.setPhone("555-0004-1111");
         user10.setActive(true);
         user10.setAdmin(false);
         user10.setStatus("ACTIVE");
         users.add(userRepository.save(user10));

        System.out.println("Created " + users.size() + " users");
        return users;
    }

    private List<Company> createCompanies() {
        List<Company> companies = new ArrayList<>();

        // Company 1
        Company company1 = new Company();
        company1.setName("TechCorp Solutions");
        company1.setDescription("Leading technology solutions provider specializing in enterprise software development");
        companies.add(companyRepository.save(company1));

        // Company 2
        Company company2 = new Company();
        company2.setName("Digital Innovations Inc");
        company2.setDescription("Cutting-edge digital transformation consultancy helping businesses modernize their operations");
        companies.add(companyRepository.save(company2));

        // Company 3
        Company company3 = new Company();
        company3.setName("CloudFirst Technologies");
        company3.setDescription("Cloud infrastructure and migration specialists providing scalable solutions for modern businesses");
        companies.add(companyRepository.save(company3));

        // Company 4
        Company company4 = new Company();
        company4.setName("DataDriven Analytics");
        company4.setDescription("Advanced data analytics and business intelligence platform for data-driven decision making");
        companies.add(companyRepository.save(company4));

        // Company 5
        Company company5 = new Company();
        company5.setName("SecureNet Systems");
        company5.setDescription("Cybersecurity solutions and network protection services for enterprise-level security");
        companies.add(companyRepository.save(company5));

        System.out.println("Created " + companies.size() + " companies");
        return companies;
    }

    private void assignUsersToCompanies(List<User> users, List<Company> companies) {
        // User 1 (admin) belongs to all companies
        User admin = users.get(0);
        admin.setCompanies(new ArrayList<>(companies)); // all companies
        userRepository.save(admin);

        // User 2 belongs to first 3 companies
        User user2 = users.get(1);
        user2.setCompanies(new ArrayList<>(companies.subList(0, 3))); // companies 0,1,2
        userRepository.save(user2);

        // User 3 belongs to last 3 companies
        User user3 = users.get(2);
        user3.setCompanies(new ArrayList<>(companies.subList(2, 5))); // companies 2,3,4
        userRepository.save(user3);

        // User 4 (inactive) belongs to only first company
        User user4 = users.get(3);
        user4.setCompanies(new ArrayList<>(List.of(companies.get(0)))); // just company 0
        userRepository.save(user4);


        // Add remaining users to 5th company
        User user5 = users.get(4);
        user5.setCompanies(new ArrayList<>(List.of(companies.get(2))));
        userRepository.save(user5);
        User user6 = users.get(5);
        user6.setCompanies(new ArrayList<>(List.of(companies.get(2))));
        userRepository.save(user6);
        User user7 = users.get(6);
        user7.setCompanies(new ArrayList<>(List.of(companies.get(2))));
        userRepository.save(user7);
        User user8 = users.get(7);
        user8.setCompanies(new ArrayList<>(List.of(companies.get(2))));
        userRepository.save(user8);
         User user9 = users.get(8);
         user9.setCompanies(new ArrayList<>(List.of(companies.get(2))));
         userRepository.save(user9);

        System.out.println("Assigned users to companies");
    }

    private List<Team> createTeams(List<Company> companies) {
        List<Team> teams = new ArrayList<>();

        for (int i = 0; i < companies.size(); i++) {
            Company company = companies.get(i);
            String companyPrefix = company.getName().split(" ")[0]; // Get first word of company name

            // Create 3 teams per company
            for (int j = 1; j <= 3; j++) {
                Team team = new Team();
                team.setName(companyPrefix + " Team " + j);
                team.setDescription("Team " + j + " for " + company.getName() + " focusing on specialized project delivery");
                team.setCompany(company);
                teams.add(teamRepository.save(team));
            }
        }

        System.out.println("Created " + teams.size() + " teams");
        return teams;
    }

    private void assignUsersToTeams(List<User> users, List<Team> teams) {
        // Assign users to teams based on their company relationships
        for (User user : users) {
            List<Team> userTeams = new ArrayList<>();

            // For each company the user belongs to, assign them to 1-2 teams
            if (user.getCompanies() != null) {
                for (Company company : user.getCompanies()) {
                    // Find teams for this company
                    List<Team> companyTeams = teams.stream()
                            .filter(team -> team.getCompany().getId().equals(company.getId()))
                            .toList();

                    // Add user to first 2 teams of each company they belong to
                    for (int i = 0; i < Math.min(2, companyTeams.size()); i++) {
                        userTeams.add(companyTeams.get(i));
                    }
                }
            }

            user.setTeams(userTeams);
            userRepository.save(user);
        }

        System.out.println("Assigned users to teams");
    }

    private void createProjects(List<Team> teams) {
        List<Project> projects = new ArrayList<>();

        for (Team team : teams) {
            String teamPrefix = team.getName().replace(" ", "");

            // Create 3 projects per team
            for (int i = 1; i <= 3; i++) {
                Project project = new Project();
                project.setName(teamPrefix + " Project " + i);
                project.setDescription("Project " + i + " managed by " + team.getName() +
                        " - delivering innovative solutions for business requirements");
                project.setActive(i <= 2); // First 2 projects are active, 3rd is inactive
                project.setTeam(team);
                projects.add(projectRepository.save(project));
            }
        }

        System.out.println("Created " + projects.size() + " projects");
    }

    private void createAnnouncements(List<Company> companies, List<User> users) {
        List<Announcement> announcements = new ArrayList<>();

        for (Company company : companies) {
            // Get users who belong to this company to be potential authors
            List<User> companyUsers = users.stream()
                    .filter(user -> user.getCompanies() != null &&
                            user.getCompanies().stream()
                                    .anyMatch(c -> c.getId().equals(company.getId())))
                    .toList();

            // Create 3 announcements per company
            for (int i = 1; i <= 3; i++) {
                Announcement announcement = new Announcement();
                announcement.setDate(LocalDateTime.now().minusDays(i * 2)); // Spread announcements over past days
                announcement.setTitle("Important Update #" + i + " from " + company.getName());
                announcement.setMessage("This is announcement " + i + " from " + company.getName() +
                        ". We are excited to share important updates about our ongoing initiatives and future plans.");
                announcement.setCompany(company);

                // Assign author from company users (cycle through available users)
                if (!companyUsers.isEmpty()) {
                    User author = companyUsers.get((i - 1) % companyUsers.size());
                    announcement.setAuthor(author);
                }

                announcements.add(announcementRepository.save(announcement));
            }
        }

        System.out.println("Created " + announcements.size() + " announcements");
    }
}
