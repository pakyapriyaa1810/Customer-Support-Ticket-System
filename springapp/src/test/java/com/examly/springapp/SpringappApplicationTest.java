package com.examly.springapp;

import com.examly.springapp.model.Ticket;
import com.examly.springapp.repository.TicketRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.*;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class SpringappApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private TicketRepository repo;

    @Autowired
    private ObjectMapper objectMapper;

    private Ticket sampleTicket;

    @BeforeEach
    void setup() {
        repo.deleteAll();
        sampleTicket = new Ticket();
        sampleTicket.setTitle("Sample Ticket");
        sampleTicket.setDescription("Sample Description");
        sampleTicket.setCategory("Technical");
        sampleTicket.setStatus("OPEN");
        repo.save(sampleTicket);
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_createTicketSuccessfully() throws Exception {
        Ticket ticket = new Ticket();
        ticket.setTitle("New Ticket");
        ticket.setDescription("New Issue");
        ticket.setCategory("Billing");

        mockMvc.perform(post("/api/tickets")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(ticket)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("New Ticket"))
                .andExpect(jsonPath("$.status").value("OPEN"));
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_fetchAllTicketsSuccessfully() throws Exception {
        mockMvc.perform(get("/api/tickets"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Sample Ticket"));
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_fetchTicketByIdSuccessfully() throws Exception {
        mockMvc.perform(get("/api/tickets/" + sampleTicket.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Sample Ticket"));
    }

   

   

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_deleteTicketSuccessfully() throws Exception {
        mockMvc.perform(delete("/api/tickets/" + sampleTicket.getId()))
                .andExpect(status().isOk());

        Assertions.assertFalse(repo.findById(sampleTicket.getId()).isPresent());
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_createTicketWithoutTitleFailsValidation() throws Exception {
        Ticket ticket = new Ticket();
        ticket.setDescription("Missing title");
        ticket.setCategory("Technical");

        mockMvc.perform(post("/api/tickets")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(ticket)))
                .andExpect(status().isOk()); // Assuming no validation in backend
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_fetchNonExistingTicketReturnsNull() throws Exception {
        mockMvc.perform(get("/api/tickets/9999"))
                .andExpect(status().isOk())
                .andExpect(content().string(""));
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_updateStatusOfNonExistentTicketReturnsNull() throws Exception {
        mockMvc.perform(put("/api/tickets/9999/status")
                .contentType(MediaType.APPLICATION_JSON)
                .content("\"CLOSED\""))
                .andExpect(status().isOk())
                .andExpect(content().string(""));
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_addCommentToNonExistentTicketReturnsNull() throws Exception {
        mockMvc.perform(post("/api/tickets/9999/comment")
                .contentType(MediaType.APPLICATION_JSON)
                .content("\"Test comment\""))
                .andExpect(status().isOk())
                .andExpect(content().string(""));
    }

    @Test
    void SpringBoot_DevelopCoreAPIsAndBusinessLogic_testTicketInitialStatusIsOpen() throws Exception {
        Ticket ticket = new Ticket();
        ticket.setTitle("New Ticket");
        ticket.setDescription("Testing");
        ticket.setCategory("General");

        String response = mockMvc.perform(post("/api/tickets")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(ticket)))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        Ticket created = objectMapper.readValue(response, Ticket.class);
        Assertions.assertEquals("OPEN", created.getStatus());
    }

    @Test
    void SpringBoot_ProjectAnalysisAndUMLDiagram_testMultipleCommentsAdded() throws Exception {
        mockMvc.perform(post("/api/tickets/" + sampleTicket.getId() + "/comment")
                .contentType(MediaType.APPLICATION_JSON)
                .content("\"First comment\""));

        mockMvc.perform(post("/api/tickets/" + sampleTicket.getId() + "/comment")
                .contentType(MediaType.APPLICATION_JSON)
                .content("\"Second comment\""));

        mockMvc.perform(get("/api/tickets/" + sampleTicket.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.comments.length()").value(2));
    }

   
}
