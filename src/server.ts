import { app } from "./app";
import { env } from "./config/env";

const bootstrap = async () => {
	app.listen(env.PORT, (err) => {
		if (err) {
			console.log("Failed to start server:", err);
		}
		console.log(`Server running on http://localhost:${env.PORT}`);
	});
};
bootstrap();
