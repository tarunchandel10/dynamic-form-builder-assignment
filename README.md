# Dynamic Form Builder Assignment

## Overview

This project is a Dynamic Form Builder built using Laravel, Blade Components, JavaScript, jQuery, Bootstrap, and SortableJS.

The application allows users to create and configure forms dynamically through a drag-and-drop interface, manage field properties, preview forms, reorder fields, and export the generated form schema as JSON.

The solution was implemented directly within the provided Laravel project as required by the assignment.

---

## Features

### Supported Field Types

* Text Input
* Text Area
* Email Input
* Phone Input
* Number Input
* Dropdown
* Radio Buttons
* Checkboxes
* Date Picker
* File Upload
* Title
* Description
* New Line
* Page Break
* Hidden Field
* State
* City
* State & City

---

## Core Functionality

### Form Builder

* Add fields dynamically from the field palette
* Configure field properties
* Duplicate fields
* Delete fields
* Reorder fields using drag-and-drop
* Generate JSON schema from the configured form

### Field Configuration

Field configuration is adapted based on field type and supports:

* Label
* Placeholder
* Required
* Min Length
* Max Length
* Default Value
* CSS Class
* Options List (Dropdown, Radio, Checkbox)

### Form Preview

A Preview Mode allows users to view the generated form as an interactive HTML form before exporting.

### Local Storage Persistence

Form state is automatically saved to LocalStorage and restored after page refresh.

---

## Blade Components

Reusable Laravel Blade Components were used for form configuration controls:

* Input Component
* Select Component
* Textarea Component
* Button Component

This improves maintainability, consistency, and reusability across the application.

---

## Drag & Drop Library

### SortableJS

SortableJS was used for drag-and-drop field reordering because it is:

* Lightweight
* Reliable
* Easy to integrate with Laravel projects
* Well suited for sortable form-builder interfaces

Fields can be reordered using the move handle provided on each field card.

---

## Bonus Features Implemented

* Form Preview Mode
* LocalStorage Persistence
* Delete Confirmation
* Drag-over Visual Feedback
* JSON Schema Export Modal

---

## Technologies Used

* Laravel
* Blade Components
* JavaScript (ES6)
* jQuery
* Bootstrap
* SortableJS

---

## Project Setup

As specified in the assignment instructions:

```bash
git clone https://github.com/tarunchandel10/dynamic-form-builder-assignment.git

cd dynamic-form-builder-assignment

composer upgrade

php artisan serve
```

Open the application at:

```text
http://127.0.0.1:8000
```

### Environment Configuration

A preconfigured `.env` file is included in the repository for assignment evaluation purposes, allowing the application to run without additional environment setup steps.


## Sample JSON Output

```json
{
  "title": "Sample Form",
  "fields": [
    {
      "id": 123456789,
      "type": "text",
      "label": "Full Name",
      "required": true,
      "placeholder": "Enter your name",
      "minLength": "2",
      "maxLength": "50",
      "cssClass": "",
      "defaultValue": ""
    }
  ]
}
```

---

## Assumptions

* Backend form submission is outside the scope of this assignment.
* JSON schema generation is handled entirely on the client side.
* State and City fields are preview representations for location-based inputs.
* Form state persistence is implemented using browser LocalStorage.
* Only the Form Editor tab is functional as specified in the assignment requirements.

---

## Author

**Tarunender Singh**

Frontend Developer
