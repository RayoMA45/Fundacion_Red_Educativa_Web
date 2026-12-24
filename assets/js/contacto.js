document.addEventListener('DOMContentLoaded', () => {
    const selectMotivo = document.getElementById('motivo');

    const grupoPrograma = document.getElementById('grupo-programa');
    const selectPrograma = document.getElementById('programa');

    const grupoSeguridad = document.getElementById('grupo-seguridad');
    const selectSeguridad = document.getElementById('seguridad');

    if (selectMotivo) {
        selectMotivo.addEventListener('change', () => {
            const motivo = selectMotivo.value;

            // Primero ocultamos ambos, quitamos required y limpiamos su valor
            grupoPrograma.style.display = 'none';
            selectPrograma.removeAttribute('required');
            selectPrograma.value = '';

            grupoSeguridad.style.display = 'none';
            selectSeguridad.removeAttribute('required');
            selectSeguridad.value = '';

            // Mostramos solo el que corresponda según el motivo elegido
            if (motivo === 'Información Programas Académicos') {
                grupoPrograma.style.display = 'block';
                selectPrograma.setAttribute('required', 'required');
            } else if (motivo === 'Información Seguridad') {
                grupoSeguridad.style.display = 'block';
                selectSeguridad.setAttribute('required', 'required');
            }
        });
    }
});