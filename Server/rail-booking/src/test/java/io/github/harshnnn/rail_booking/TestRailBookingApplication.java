package io.github.harshnnn.rail_booking;

import org.springframework.boot.SpringApplication;

public class TestRailBookingApplication {

	public static void main(String[] args) {
		SpringApplication.from(RailBookingApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
