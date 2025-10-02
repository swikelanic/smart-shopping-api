# Smart Shopping API

A REST API for managing a shopping list. Users can add, view, update, and delete items from their shopping list. Data is persisted in a JSON file.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Setup](#setup)
- [Running the API](#running-the-api)
- [Endpoints](#endpoints)
  - [GET /items](#get-items)
  - [GET /items/:id](#get-item-by-id)
  - [POST /items](#post-add-item)
  - [PUT /items/:id](#put-update-item)
  - [DELETE /items/:id](#delete-item)
- [Data Persistence](#data-persistence)
- [Error Handling](#error-handling)
- [Testing](#testing)

---

## Project Overview

This API allows you to manage a shopping list with items such as milk, eggs, bread, etc.  
Each item has the following fields:

- `id` (number): Unique identifier
- `name` (string): Item name
- `quantity` (number): Quantity of the item
- `purchased` (boolean): Purchase status

---

## Setup

1. Clone the repository:

```bash
git clone <your-repo-url>
cd smart-shopping-api
