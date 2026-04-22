package com.ai.interview.simulator.interview_backend.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;


import java.io.IOException;
import java.util.*;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import okhttp3.*;
import com.fasterxml.jackson.databind.*;

@Service
public class GeminiService {
    @Value("${GEMINI_API_KEY}")
    private String apiKey;

    private static final String GEMINI_MODEL = "gemini-1.5-flash";
    private static final String GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/"+GEMINI_MODEL+":generateContent?key=";

    // // ✅ Generate interview questions (2 arguments)
    // public Map<String, Object> generateQuestions(String role, String skills) {
    //     List<String> questions = new ArrayList<>();
    //     questions.add("Explain the main responsibilities of a " + role + " in a project using " + skills + ".");
    //     questions.add("What challenges might you face as a " + role + " while using " + skills + "?");
    //     questions.add("Describe a real-world example where " + skills + " improved efficiency.");
    //     questions.add("How would you debug a complex issue related to " + skills + "?");
    //     questions.add("What tools or frameworks enhance a " + role + " working with " + skills + "?");

    //     Map<String, Object> result = new HashMap<>();
    //     result.put("role", role);
    //     result.put("skills", skills);
    //     result.put("questions", questions);

    //     return result;
    // }

    // ✅ Evaluate an answer (used by EvaluationController)
    public Map<String, String> evaluateAnswer(String question, String answer) {
        int score;
        String feedback;

        if (answer == null || answer.trim().isEmpty()) {
            score = 0;
            feedback = "No answer provided.";
        } else if (answer.length() > 150) {
            score = 10;
            feedback = "Excellent, very detailed answer.";
        } else if (answer.length() > 80) {
            score = 8;
            feedback = "Good answer with sufficient detail.";
        } else if (answer.length() > 40) {
            score = 6;
            feedback = "Average answer; could be improved.";
        } else {
            score = 4;
            feedback = "Too short; needs more detail.";
        }

        Map<String, String> result = new HashMap<>();
        result.put("question", question);
        result.put("answer", answer);
        result.put("score", String.valueOf(score));
        result.put("feedback", feedback);

        return result;
    }
    public Map<String, Object> generateQuestions(String role, String skills) {

        String prompt = String.format(
                "Generate 5 realistic technical interview questions for a %s role. " +
                "Focus on skills: %s. Return ONLY a JSON array of questions (strings).",
                role, skills
        );

        OkHttpClient client = new OkHttpClient();

        String requestJson = "{\n" +
                "  \"contents\": [{ \"parts\": [{ \"text\": \"" + prompt + "\" }] }]\n" +
                "}";

        Request request = new Request.Builder()
                .url(GEMINI_URL + apiKey)
                .post(RequestBody.create(requestJson, MediaType.parse("application/json")))
                .build();

        try (Response response = client.newCall(request).execute()) {

            if (!response.isSuccessful()) {
                return Map.of("error", "Gemini API request failed: " + response.code());
            }
             String responseBody = response.body().string();

            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(responseBody);

            // Extract Gemini text
            String text = root.path("candidates").get(0)
                    .path("content").path("parts").get(0)
                    .path("text").asText();

            // Convert returned text → actual List<String>
            List<String> questions = mapper.readValue(text, List.class);

            return Map.of("questions", questions);

        } catch (IOException e) {
            e.printStackTrace();
            return Map.of("error", "Exception: " + e.getMessage());
}
}

}
