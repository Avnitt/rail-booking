package io.github.harshnnn.rail_booking;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;

@Import(TestcontainersConfiguration.class)
@SpringBootTest
class RailBookingApplicationTests {

	@Test
	void contextLoads() {
	}

}
