# AI Farming Assistant

This repository contains the complete AI Farming Assistant application, structured into two separate development branches:

## 📁 Repository Structure

### `/API`
This folder contains the **Production-Ready Web Application**. It uses the Groq AI external pipeline for crop analysis and predictive analytics. 
- Contains its own React frontend (`client/`) and Node.js backend (`server/`).
- Uses local JSON storage for history tracking.
- To run this version, `cd API` and use `npm run dev`.

### `/ML`
This folder contains the **Machine Learning** development environment. It is reserved for training custom models and testing custom integrations separate from the Groq API pipeline.
- Contains the base boilerplate code (`client/` and `server/`).
- Will be used by the ML engineer to integrate custom endpoints.

---
*Developed by Supriyo-SP and Contributors.*
