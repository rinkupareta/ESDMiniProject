package com.example.studenterp.config;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.io.IOException;
import java.util.Set;

@Configuration
public class SecurityConfig {

    // CHANGE THIS BASED ON YOUR REQUIREMENT
    private static final Set<String> ALLOWED_EMAILS = Set.of(
            "student1.mithlesh@gmail.com",
            "student2.ramesh@gmail.com"
    );

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

        http
                .cors(Customizer.withDefaults())
                .csrf(csrf -> csrf.disable())

                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/error", "/access-denied").permitAll()
                        .requestMatchers("/oauth2/**").permitAll()
                        .anyRequest().authenticated()
                )

                .oauth2Login(oauth -> oauth
                        .loginPage("/oauth2/authorization/google")
                        .successHandler(new AuthenticationSuccessHandler() {
                            @Override
                            public void onAuthenticationSuccess(HttpServletRequest req,
                                                                HttpServletResponse resp,
                                                                Authentication auth)
                                    throws IOException {

                                OAuth2User user = (OAuth2User) auth.getPrincipal();
                                String email = user.getAttribute("email");

                                // ALLOWED EMAIL CONDITION
                                if (!ALLOWED_EMAILS.contains(email)) {
                                    resp.sendRedirect("http://localhost:3000/access-denied");
                                    return;
                                }

                                // Redirect user to React
                                resp.sendRedirect("http://localhost:3000/add-student");
                            }
                        })
                )

                .logout(logout -> logout
                        .logoutSuccessUrl("http://localhost:3000")
                        .permitAll()
                );

        return http.build();
    }

    // CORS SETTINGS
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOrigins("http://localhost:3000")
                        .allowedMethods("GET", "POST", "PUT", "DELETE")
                        .allowCredentials(true);
            }
        };
    }
}
