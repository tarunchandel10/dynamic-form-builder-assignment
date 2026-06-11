let draggedFieldType = null;
const formState = {
    title: "",
    fields: []
};

$(function () {

    $(".field-tile").on("dragstart", function () {

    draggedFieldType =
        $(this).data("type");

    });

    $("#dropZone").on("dragover", function (e) {

        e.preventDefault();

        $(this).addClass("drag-over");

    });

    $("#dropZone").on("dragleave", function () {

    $(this).removeClass("drag-over");

    });

    $("#dropZone").on("drop", function (e) {

    e.preventDefault();

    $(this).removeClass("drag-over");

    if (!draggedFieldType) {
        return;
    }

    addField(draggedFieldType);

    draggedFieldType = null;

    });

    // Title Counter
    $("#formTitle").on("input", function () {
        $("#titleCount").text($(this).val().length);
        formState.title = $(this).val();

        saveToLocalStorage();
    });


    $(".field-tile").on("click", function () {

    addField(
        $(this).data("type")
    );

    });

    function addField(type) {

    const field = {
        id: Date.now(),
        type: type,
        label: getDefaultLabel(type),
        required: false,
        placeholder: "",
        minLength: "",
        maxLength: "",
        cssClass: "",
        defaultValue: ""
    };

    if (
        type === "dropdown" ||
        type === "radio" ||
        type === "checkbox"
    ) {

        field.options = [
            "Option 1",
            "Option 2"
        ];

    }

    formState.fields.push(field);

    renderFields();

    saveToLocalStorage();

}

    // Next Button
    $("#nextBtn").on("click", function () {

    const schema = {
        title: formState.title,
        fields: formState.fields
    };

    // console.log(schema);

    $("#jsonOutput").text(
        JSON.stringify(schema, null, 2)
    );

    $("#jsonModal").modal("show");

});

    $("#addFieldsTab").on("click", function (e) {

        e.preventDefault();

        $(this).addClass("active");
        $("#fieldOptionsTab").removeClass("active");

        $("#fieldsPanel").show();
        $("#fieldOptionsPanel").hide();

    });

    $("#fieldOptionsTab").on("click", function (e) {

        e.preventDefault();

        $(this).addClass("active");
        $("#addFieldsTab").removeClass("active");

        $("#fieldsPanel").hide();
        $("#fieldOptionsPanel").show();

    });

    loadFromLocalStorage();
    $("#previewTab").on("click", function () {

    $(".col-lg-4").hide();
    $("#editorTab").removeClass("active");
    $("#previewTab").addClass("active");

    $("#editorView").hide();
    $("#previewView").show();

    renderPreview();

});

$("#editorTab").on("click", function () {

    $("#previewTab").removeClass("active");
    $("#editorTab").addClass("active");
    $(".col-lg-4").show();
    $("#previewView").hide();
    $("#editorView").show();

});

});

function getDefaultLabel(type) {

    const labels = {
        text: "Text Input",
        textarea: "Text Area",
        email: "Email Input",
        number: "Number Input",
        phone: "Phone Input",
        dropdown: "Dropdown",
        radio: "Radio Buttons",
        checkbox: "Checkboxes",
        date: "Date Picker",
        file: "File Upload",

        title: "Section Title",
        description: "Description",
        newline: "New Line",
        pagebreak: "Page Break",
        hidden: "Hidden Field",

        state: "State",
        city: "City",
        statecity: "State & City"
    };

    return labels[type] || "Field";
}

function renderFields() {

    const container = $("#canvasFields");

    container.empty();

    // Empty State Toggle
    if (formState.fields.length === 0) {
        $(".empty-state").show();
        return;
    } else {
        $(".empty-state").hide();
    }

    formState.fields.forEach(field => {

        container.append(`

            <div class="field-card" data-id="${field.id}">

                <div class="d-flex justify-content-between align-items-start">

                    <div>

                        <div class="field-title">

                            ${getFieldIcon(field.type)}

                            ${field.label}

                            ${field.required
                                ? '<span class="badge badge-danger ml-2">Required</span>'
                                : ''
                            }

                        </div>

                        <div class="field-preview">
                            ${generateFieldMarkup(field)}
                        </div>

                    </div>

                    <div class="field-actions">

                    <span
                        class="move-handle"
                        title="Drag to reorder">
                        ↕
                    </span>

                    <button
                        class="btn btn-sm btn-light edit-btn"
                        data-id="${field.id}"
                        title="Edit">
                        ✏
                    </button>

                    <button
                        class="btn btn-sm btn-light duplicate-btn"
                        data-id="${field.id}"
                        title="Duplicate">
                        📄
                    </button>

                    <button
                        class="btn btn-sm btn-light delete-btn"
                        data-id="${field.id}"
                        title="Delete">
                        🗑
                    </button>

                </div>

                </div>

            </div>

        `);

    });

    bindActions();

    initSortable();
}

function renderFieldPreview(field) {

    switch (field.type) {

        case "title":
            return "Large section heading";

        case "description":
            return "Helper description text";

        case "newline":
            return "Layout spacer";

        case "pagebreak":
            return "Multi-step form separator";

        case "hidden":
            return "Hidden value";

        case "state":
            return "State selector";

        case "city":
            return "City selector";

        case "statecity":
            return "State + City selector";

        case "text":
            return "Single line input";

        case "textarea":
            return "Multi line input";

        case "email":
            return "Email validation";

        case "number":
            return "Numeric input";

        case "phone":
            return "Phone input";

        case "dropdown":
            return "Selectable options";

        case "radio":
            return "Single choice";

        case "checkbox":
            return "Multiple choice";

        case "date":
            return "Date selection";

        case "file":
            return "File attachment";

        default:
            return field.type;
    }
}

function generateFieldMarkup(field) {

    switch (field.type) {

        case "text":
        case "email":
        case "number":
        case "phone":

            return `
                <input
                    type="text"
                    class="form-control mt-2"
                    placeholder="${field.placeholder || 'Enter value'}"
                    value="${field.defaultValue || ''}"
                    disabled>

                <small class="text-muted d-block mt-1">
                    ${field.minLength ? `Min: ${field.minLength}` : ''}
                    ${field.maxLength ? ` | Max: ${field.maxLength}` : ''}
                </small>
            `;

        case "textarea":

            return `
                <textarea
                    class="form-control mt-2"
                    rows="3"
                    placeholder="${field.placeholder || 'Enter text'}"
                    disabled></textarea>
            `;

        case "dropdown":

            return `
                <select
                    class="form-control mt-2"
                    disabled>

                    <option>
                        Select Option
                    </option>

                    ${(field.options || [])
                        .map(option =>
                            `<option>${option}</option>`
                        )
                        .join("")}

                </select>

                <small class="text-muted d-block mt-1">
                    Options:
                    ${(field.options || []).join(", ")}
                </small>
            `;

        case "radio":

            return (field.options || [])
                .map(option => `
                    <div class="mt-1">
                        <label class="d-flex  align-items-center">
                            <input class="me-2" type="radio" disabled>
                            ${option}
                        </label>
                    </div>
                `)
                .join("");

        case "checkbox":

            return (field.options || [])
                .map(option => `
                    <div class="mt-1">
                        <label class="d-flex align-items-center">
                            <input class="me-2" type="checkbox" disabled>
                            ${option}
                        </label>
                    </div>
                `)
                .join("");

        case "date":

            return `
                <input
                    type="date"
                    class="form-control mt-2"
                    disabled>
            `;

        case "file":

            return `
                <input
                    type="file"
                    class="form-control mt-2"
                    disabled>
            `;

        case "title":

            return `
                <h3 style="
                    margin-top:12px;
                    font-weight:700;
                    color:#0f172a;
                ">
                    ${field.label}
                </h3>
            `;

        case "description":

            return `
                <p style="
                    margin-top:10px;
                    color:#64748b;
                    line-height:1.6;
                ">
                    Description text goes here...
                </p>
            `;

        case "newline":
            return `
                <div style="
                    height:20px;
                    border-top:1px dashed #d1d5db;
                    margin-top:10px;
                "></div>
            `;

        case "pagebreak":
            return `
            <div style="
                text-align:center;
                padding:12px;
                background:#eff6ff;
                border:1px dashed #60a5fa;
                border-radius:10px;
                color:#2563eb;
                font-weight:600;
            ">
                Page Break
            </div>
            `;

        case "hidden":

            return `
                <span class="badge badge-secondary">
                    Hidden Field
                </span>
            `;

        case "state":

            return `
                <select
                    class="form-control mt-2"
                    disabled>
                    <option>Select State</option>
                </select>
            `;

        case "city":

            return `
                <select
                    class="form-control mt-2"
                    disabled>
                    <option>Select City</option>
                </select>
            `;

        case "statecity":

            return `
                <div class="row mt-2">

                    <div class="col-md-6">
                        <select
                            class="form-control"
                            disabled>
                            <option>State</option>
                        </select>
                    </div>

                    <div class="col-md-6">
                        <select
                            class="form-control"
                            disabled>
                            <option>City</option>
                        </select>
                    </div>

                </div>
            `;

        default:
            return "";
    }
}

function getFieldIcon(type) {

    const icons = {

        text: "📝",
        textarea: "📄",
        email: "📧",
        number: "🔢",
        phone: "📱",
        dropdown: "⬇️",
        radio: "🔘",
        checkbox: "☑️",
        date: "📅",
        file: "📁"

    };

    return icons[type] || "📌";
}

function bindActions() {

    // Delete
    $(".delete-btn").on("click", function () {

    const id = $(this).data("id");

    if (!confirm("Are you sure you want to delete this field?")) {
        return;
    }

    formState.fields =
        formState.fields.filter(
            field => field.id !== id
        );

    renderFields();

    saveToLocalStorage();

    });

    // Duplicate
    $(".duplicate-btn").off().on("click", function () {

        const id = Number($(this).data("id"));

        const field =
            formState.fields.find(
                field => field.id === id
            );

        const clone = {
            ...field,
            id: Date.now()
        };

        formState.fields.push(clone);

        renderFields();

        saveToLocalStorage();
    });

    // Edit
    $(".edit-btn").off().on("click", function () {

        const id = Number($(this).data("id"));

        const field =
            formState.fields.find(
                field => field.id === id
            );

        showFieldOptions(field);
    });

}

function showFieldOptions(field) {

    $("#placeholderWrapper").hide();
    $("#minWrapper").hide();
    $("#maxWrapper").hide();
    $("#defaultWrapper").hide();
    $("#requiredWrapper").hide();
    $("#optionsWrapper").hide();
    $("#cssWrapper").hide();

    switch(field.type) {

            case "text":
            case "email":
            case "phone":
            case "number":
            case "textarea":

                $("#placeholderWrapper").show();
                $("#minWrapper").show();
                $("#maxWrapper").show();
                $("#defaultWrapper").show();
                $("#requiredWrapper").show();
                $("#cssWrapper").show();

                break;

            case "dropdown":
            case "radio":
            case "checkbox":

                $("#optionsWrapper").show();
                $("#requiredWrapper").show();
                $("#cssWrapper").show();

                break;

            case "title":

                $("#cssWrapper").show();

                break;

            case "description":

                $("#defaultWrapper").show();
                $("#cssWrapper").show();

                break;

            case "date":
            case "file":
            case "state":
            case "city":
            case "statecity":

                $("#requiredWrapper").show();
                $("#cssWrapper").show();

                break;

            case "newline":
            case "pagebreak":
            case "hidden":

                $("#cssWrapper").show();

                break;
        }

    $("#addFieldsTab").removeClass("active");
    $("#fieldOptionsTab").addClass("active");

    $("#fieldsPanel").hide();
    $("#fieldOptionsPanel").show();

    $("#fieldLabel").val(field.label || "");
    $("#fieldPlaceholder").val(field.placeholder || "");
    $("#fieldMin").val(field.minLength || "");
    $("#fieldMax").val(field.maxLength || "");
    $("#fieldDefault").val(field.defaultValue || "");
    $("#fieldCssClass").val(field.cssClass || "");
    $("#fieldRequired").val(field.required ? "true" : "false");

    const optionFields = [
        "dropdown",
        "radio",
        "checkbox"
    ];

    if (optionFields.includes(field.type)) {

        $("#optionsWrapper").show();

        renderOptions(field);

    } else {

        $("#optionsWrapper").hide();

    }

    $("#saveFieldBtn")
        .off("click")
        .on("click", function () {

            field.label = $("#fieldLabel").val();

            field.placeholder =
                $("#fieldPlaceholder").val();

            field.minLength =
                $("#fieldMin").val();

            field.maxLength =
                $("#fieldMax").val();

            field.defaultValue =
                $("#fieldDefault").val();

            field.cssClass =
                $("#fieldCssClass").val();

            field.required =
                $("#fieldRequired").val() === "true";

            renderFields();

            saveToLocalStorage();

        });

}

function renderOptions(field) {

    const container =
        $("#optionsContainer");

    container.empty();

    field.options.forEach((option, index) => {

        container.append(`

            <div class="d-flex mb-2">

                <input
                    type="text"
                    class="form-control option-input"
                    data-index="${index}"
                    value="${option}">

                <button
                    class="btn btn-danger ml-2 remove-option"
                    data-index="${index}">
                    ×
                </button>

            </div>

        `);

    });

    $(".option-input")
        .off("input")
        .on("input", function () {

            const index =
                $(this).data("index");

            field.options[index] =
                $(this).val();

        });

    $(".remove-option")
        .off("click")
        .on("click", function () {

            const index =
                $(this).data("index");

            field.options.splice(index, 1);

            renderOptions(field);

        });

    $("#addOptionBtn")
        .off("click")
        .on("click", function () {

            field.options.push(
                `Option ${field.options.length + 1}`
            );

            renderOptions(field);

        });

}

let sortableInstance = null;

function initSortable() {

    const container =
        document.getElementById("canvasFields");

    if (!container) return;

    if (sortableInstance) {
        sortableInstance.destroy();
    }

    sortableInstance = Sortable.create(container, {

        animation: 150,

        draggable: ".field-card",

        handle: ".move-handle",

        ghostClass: "sortable-ghost",

        onEnd: function (evt) {

            const moved =
                formState.fields.splice(
                    evt.oldIndex,
                    1
                )[0];

            formState.fields.splice(
                evt.newIndex,
                0,
                moved
            );

            saveToLocalStorage();
        }

    });

}

function saveToLocalStorage() {

    localStorage.setItem(
        "formBuilder",
        JSON.stringify(formState)
    );
}

function loadFromLocalStorage() {

    const saved =
        localStorage.getItem(
            "formBuilder"
        );

    if (!saved) return;

    const data =
        JSON.parse(saved);

    formState.title =
        data.title || "";

    formState.fields =
        data.fields || [];

    $("#formTitle").val(
        formState.title
    );

    $("#titleCount").text(
        formState.title.length
    );

    renderFields();
}

function renderPreview() {

    let html = '';

    formState.fields.forEach(field => {

        html += `
            <div class="card mb-3">
                <div class="card-body">

                    <label class="font-weight-bold">
                        ${field.label}
                        ${field.required
                            ? '<span class="text-danger">*</span>'
                            : ''
                        }
                    </label>
        `;

        switch(field.type){

            case 'text':
            case 'email':
            case 'phone':
            case 'number':

                html += `
                    <input
                        type="${field.type === 'email'
                            ? 'email'
                            : field.type === 'number'
                            ? 'number'
                            : field.type === 'phone'
                            ? 'tel'
                            : 'text'}"
                        class="form-control"
                        placeholder="${field.placeholder || ''}">
                `;
                break;

            case 'textarea':

                html += `
                    <textarea
                        class="form-control"
                        rows="3"
                        placeholder="${field.placeholder || ''}">
                    </textarea>
                `;
                break;

            case 'dropdown':

                html += `
                    <select class="form-control">
                        ${field.options.map(option =>
                            `<option>${option}</option>`
                        ).join('')}
                    </select>
                `;
                break;

            case 'checkbox':

                html += field.options.map(option => `
                    <div class="form-check">

                        <input
                            class="form-check-input"
                            type="checkbox">

                        <label class="form-check-label">
                            ${option}
                        </label>

                    </div>
                `).join('');
                break;

            case 'radio':

                html += field.options.map(option => `
                        <div class="form-check">

                            <input
                                class="form-check-input"
                                type="radio"
                                name="preview_radio_${field.id}">

                            <label class="form-check-label">
                                ${option}
                            </label>

                        </div>
                    `).join('');
                break;

            case 'date':

                html += `
                    <input
                        type="date"
                        class="form-control">
                `;
                break;

            case 'file':

                html += `
                    <input
                        type="file"
                        class="form-control">
                `;
                break;

            case 'description':

                html += `
                    <div>
                        <h6>${field.label}</h6>
                        <p class="text-muted mb-0">
                            ${field.defaultValue || ''}
                        </p>
                    </div>
                `;

                break;

            case 'title':

                html += `
                    <h3>${field.label}</h3>
                `;

                break;
            
            case 'newline':

                html += `<br>`;
                break;

            case 'pagebreak':

                html += `
                    <div class="text-center py-3">
                        <hr>
                        <span class="badge badge-secondary">
                            Page Break
                        </span>
                        <hr>
                    </div>
                `;

                break;

            case 'hidden':

                html += `
                    <div class="alert alert-warning mb-0">
                        Hidden Field (not visible to users)
                    </div>
                `;

                break;

                break;
            
                case 'state':

                html += `
                    <select class="form-control">
                        <option>Select State</option>
                        <option>Punjab</option>
                        <option>Haryana</option>
                        <option>Delhi</option>
                    </select>
                `;

                break;

            case 'city':

                html += `
                    <select class="form-control">
                        <option>Select City</option>
                        <option>Chandigarh</option>
                        <option>Mohali</option>
                        <option>Panchkula</option>
                    </select>
                `;

                break;

            case 'statecity':

                html += `
                    <div class="row">

                        <div class="col-md-6">
                            <select class="form-control">
                                <option>Select State</option>
                            </select>
                        </div>

                        <div class="col-md-6">
                            <select class="form-control">
                                <option>Select City</option>
                            </select>
                        </div>

                    </div>
                `;

                break;

        }

        html += `
                </div>
            </div>
        `;
    });

    $("#previewView").html(html);

}