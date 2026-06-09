package com.example.flipkart;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;
import org.springframework.context.annotation.ComponentScan;

@SpringBootApplication
@ComponentScan({"controller"})
@EnableJpaRepositories({"repository"})
@EntityScan({"model"})
public class FlipkartApplication {

    public static void main(String[] args) {
        SpringApplication.run(FlipkartApplication.class, args);
    }
}