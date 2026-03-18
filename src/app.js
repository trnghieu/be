import express from "express"
import cors from "cors"

import petRoutes from "./routes/pet.routes.js"
import vaccinationRoutes from "./routes/vaccination.routes.js"
import medicalRoutes from "./routes/medical.routes.js"
import authRoutes from "./routes/auth.routes.js"
import serviceRoutes from "./routes/service.routes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/pet", petRoutes)
app.use("/api/vaccinations", vaccinationRoutes)
app.use("/api/medical", medicalRoutes)
app.use("/api/auth", authRoutes)
app.use("/api/service", serviceRoutes)


export default app