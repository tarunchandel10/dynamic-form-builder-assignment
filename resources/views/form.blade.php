@extends('layouts.admin')

@section('content')
<div class="app-content">
    <div class="side-app">

        <div class="form-builder-wrapper">

            <!-- Header -->
            <div class="card mb-3 mt-5">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-center">
                        <div class="w-100">
                            <label class="font-weight-bold">Form Title</label>

                            <input
                                type="text"
                                id="formTitle"
                                class="form-control"
                                maxlength="200"
                                placeholder="Enter form title">

                            <small class="text-muted">
                                <span id="titleCount">0</span>/200 Characters
                            </small>

                            <div class="mt-2">
                                <small class="text-primary">
                                    Submission URL:
                                    <span id="formUrl">
                                        {{ url('/submit-form') }}
                                    </span>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card mb-3">
                <div class="card-body p-2">
                    <ul class="nav nav-tabs" id="mainTabs">

						<li class="nav-item">
							<a class="nav-link active" id="editorTab" href="javascript:void(0)">
								Form Editor
							</a>
						</li>

						<li class="nav-item">
							<a class="nav-link" id="previewTab" href="javascript:void(0)">
								Preview
							</a>
						</li>

						<li class="nav-item">
							<a class="nav-link" href="javascript:void(0)">
								Settings
							</a>
						</li>

					</ul>
                </div>
            </div>

            <!-- Main Layout -->
            <div class="row">

                <!-- Canvas -->
                <div class="col-lg-8">

                    <div class="card">
                        <div class="card-header">
                            <h5 class="mb-0">Form Canvas</h5>
                        </div>

                        <div class="card-body">

                            <div id="editorView">

								<div id="dropZone" class="drop-zone">

									<div class="empty-state">
										<span>✨</span>
										<h3>Start Building Your Form</h3>
										<p>
											Drag fields from the right panel or click any component to add it.
										</p>
									</div>

									<div id="canvasFields" class="row"></div>

								</div>

							</div>

							<div id="previewView" style="display:none;">
							</div>

                        </div>
                    </div>

                </div>

                <!-- Right Panel -->
                <div class="col-lg-4">

                    <div class="card">

                        <div class="card-header">
                            <ul class="nav nav-pills nav-fill">

                                <li class="nav-item ms-2 mt-2">
                                    <a
                                        class="nav-link active rounded-3 "
                                        id="addFieldsTab"
                                        href="#">
                                        Add Fields
                                    </a>
                                </li>

                                <li class="nav-item ms-2 mt-2">
                                    <a
                                        class="nav-link rounded-3"
                                        id="fieldOptionsTab"
                                        href="#">
                                        Field Options
                                    </a>
                                </li>

                            </ul>
                        </div>

                        <div class="card-body">

                            <div id="fieldsPanel">

								<div class="field-grid">

									<div class="field-tile" draggable="true" data-type="text">
										<!-- <div class="field-icon">📝</div> -->
										<div class="field-name">Text</div>
										<!-- <div class="field-desc">Single line input</div> -->
									</div>

									<div class="field-tile" draggable="true" data-type="textarea">
										<div class="field-name">Text Area</div>
									</div>

									<div class="field-tile" draggable="true" data-type="email">
										<div class="field-name">Email</div>
									</div>

									<div class="field-tile" draggable="true" data-type="number">
										<div class="field-name">Number</div>
									</div>

									<div class="field-tile" draggable="true" data-type="phone">
										<div class="field-name">Phone</div>
									</div>

									<div class="field-tile" draggable="true" data-type="dropdown">
										<div class="field-name">Dropdown</div>
									</div>

									<div class="field-tile" draggable="true" data-type="radio">
										<div class="field-name">Radio</div>
									</div>

									<div class="field-tile" draggable="true" data-type="checkbox">
										<div class="field-name">Checkbox</div>
									</div>

									<div class="field-tile" draggable="true" data-type="date">
										<div class="field-name">Date Picker</div>
									</div>

									<div class="field-tile" draggable="true" data-type="file">
										<div class="field-name">File Upload</div>
									</div>
									<div class="field-tile" draggable="true" data-type="title">
										<div class="field-name">Title</div>
									</div>

									<div class="field-tile" draggable="true" data-type="description">
										<div class="field-name">Description</div>
									</div>

									<div class="field-tile" draggable="true" data-type="newline">
										<div class="field-name">New Line</div>
									</div>

									<div class="field-tile" draggable="true" data-type="pagebreak">
										<div class="field-name">Page Break</div>
									</div>

									<div class="field-tile" draggable="true" data-type="hidden">
										<div class="field-name">Hidden Field</div>
									</div>

									<div class="field-tile" draggable="true" data-type="state">
										<div class="field-name">State</div>
									</div>

									<div class="field-tile" draggable="true" data-type="city">
										<div class="field-name">City</div>
									</div>

									<div class="field-tile" draggable="true" data-type="statecity">
										<div class="field-name">State & City</div>
									</div>

								</div>

							</div>

							<div id="fieldOptionsPanel" style="display:none;">

								<div class="card border-0 shadow-none">

									<div class="card-body p-0">

										<x-form-builder.input
											label="Label"
											id="fieldLabel"
										/>
										<div id="placeholderWrapper">
											<x-form-builder.input
												label="Placeholder"
												id="fieldPlaceholder"
											/>
										</div>
										<div id="minWrapper">
											<x-form-builder.input
												label="Min Characters"
												id="fieldMin"
												type="number"
											/>
										</div>
										<div id="maxWrapper">
											<x-form-builder.input
												label="Max Characters"
												id="fieldMax"
												type="number"
											/>
										</div>
										<div id="defaultWrapper">
											<x-form-builder.input
												label="Default Value"
												id="fieldDefault"
											/>
										</div>
										<div id="cssWrapper">
											<x-form-builder.textarea
												label="CSS Class"
												id="fieldCssClass"
												rows="2"
											/>
										</div>
										<div
											class="form-group"
											id="optionsWrapper"
											style="display:none;">

											<label>Options</label>

											<div id="optionsContainer"></div>

											<button
												type="button"
												class="btn btn-sm btn-outline-primary mt-2"
												id="addOptionBtn">
												+ Add Option
											</button>

										</div>
										<div id="requiredWrapper">
											<x-form-builder.select
												label="Required"
												id="fieldRequired">

												<option value="false">
													No
												</option>

												<option value="true">
													Yes
												</option>

											</x-form-builder.select>
										</div>
										<x-form-builder.button
											id="saveFieldBtn"
											class="btn-primary btn-block">

											Save Changes

										</x-form-builder.button>

									</div>

								</div>

							</div>

                        </div>
                    </div>

                </div>

            </div>

            <!-- Footer -->
            <div class="d-flex justify-content-between builder-footer">

                <button class="btn btn-outline-secondary">
                    Cancel
                </button>

                <button class="btn btn-primary" id="nextBtn">
                    Next
                </button>

            </div>

        </div>

    </div>
</div>
<!-- JSON Preview Modal -->
<div
    class="modal fade"
    id="jsonModal"
    tabindex="-1"
    role="dialog">

    <div class="modal-dialog modal-lg" role="document">

        <div class="modal-content">

            <div class="modal-header">

                <h5 class="modal-title">
                    Form JSON Schema
                </h5>

                <button
                    type="button"
                    class="close"
                    data-dismiss="modal"
					onclick="$('#jsonModal').modal('hide')"
					>

                    <span>&times;</span>

                </button>

            </div>

            <div class="modal-body">

                <pre id="jsonOutput"></pre>

            </div>

            <div class="modal-footer">

                <button
					type="button"
					class="btn btn-secondary"
					onclick="$('#jsonModal').modal('hide')">
					Close
				</button>

            </div>

        </div>

    </div>

</div>

<link rel="stylesheet" href="{{ asset('css/form-builder.css') }}">
@endsection