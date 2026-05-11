import { signup, signin } from "../controllers/auth.controller.js";
import { checkDuplicateUsernameOrEmail } from "../middleware/verifySingUp.js";


export default function(app) {
  app.post("/api/auth/signup", checkDuplicateUsernameOrEmail, signup);
  app.post("/api/auth/signin", signin);
}
