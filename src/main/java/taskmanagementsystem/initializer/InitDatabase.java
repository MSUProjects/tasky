package taskmanagementsystem.initializer;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import taskmanagementsystem.model.User;
import taskmanagementsystem.model.Task;
import taskmanagementsystem.repository.TaskRepository;
import taskmanagementsystem.repository.UserRepository;

import java.time.Instant;
import java.util.List;

@Slf4j
@RequiredArgsConstructor
@Component
public class InitDatabase implements CommandLineRunner {
    private final UserRepository repository;
    private final TaskRepository taskRepository;
    private final PasswordEncoder passwordEncoder;
    @Override
    public void run(String... args) {
        User demoUser = repository.findByUsername("user").orElseGet(() -> repository.save(
                new User(null, "user", "user@gmail.com", passwordEncoder.encode("user"), "USER", null)
        ));

        if (repository.findByUsername("admin").isEmpty()) {
            repository.save(new User(null, "admin", "admin@gmail.com", passwordEncoder.encode("admin"), "ADMIN", null));
        }

        if (taskRepository.findAllByUserId(demoUser.getId()).isEmpty()) {
            String now = Instant.now().toString();
            List<Task> demoTasks = List.of(
                    new Task(null, "Review project requirements", "Read through the assignment brief and note the key deliverables.", false, now, demoUser),
                    new Task(null, "Finish database integration", "Verify the MySQL connection and confirm that the schema is created correctly.", true, now, demoUser),
                    new Task(null, "Prepare project presentation", "Create a short walkthrough of authentication, task management, and the admin view.", false, now, demoUser),
                    new Task(null, "Clean up frontend layout", "Check the responsive view and make sure the task board is easy to scan.", false, now, demoUser),
                    new Task(null, "Submit final build", "Run the clean build, test the packaged JAR, and submit the project archive.", true, now, demoUser)
            );
            taskRepository.saveAll(demoTasks);
        }

        log.info("Database initialized");
    }

}
