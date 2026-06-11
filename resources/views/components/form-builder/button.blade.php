<button
    type="{{ $type ?? 'button' }}"
    class="btn {{ $class ?? 'btn-primary' }}"
    id="{{ $id ?? '' }}">

    {{ $slot }}

</button>