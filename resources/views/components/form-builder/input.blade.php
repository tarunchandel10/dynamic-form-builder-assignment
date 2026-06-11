<div class="form-group">

    <label>{{ $label }}</label>

    <input
        type="{{ $type ?? 'text' }}"
        id="{{ $id }}"
        class="form-control"
        placeholder="{{ $placeholder ?? '' }}">

</div>