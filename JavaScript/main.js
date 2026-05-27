document.addEventListener("DOMContentLoaded", function () {
    const tableId = 'build';
    const toggleButton = document.getElementById('toggleTableBtn');
    const graphForm = document.getElementById('graphForm');
    const oyGroup = document.getElementById('oy-group');
    const oyError = document.getElementById('oy-error');

    let isTableVisible = true;

    showTable(tableId, buildings);

    drawGraph(buildings);

    toggleButton.addEventListener('click', function () {
        if (isTableVisible) {
            clearTable(tableId);
            toggleButton.textContent = 'Показать таблицу';
        } else {
            showTable(tableId, buildings);
            toggleButton.textContent = 'Скрыть таблицу';
        }

        isTableVisible = !isTableVisible;
    });

    graphForm.addEventListener('submit', function (event) {
        event.preventDefault();

        const ox = document.querySelector('input[name="ox"]:checked').value;
        const oyChecked = Array.from(document.querySelectorAll('input[name="oy"]:checked')).map(item => item.value);
        const chartType = document.getElementById('chartType').value;

        const showMax = oyChecked.includes('max');
        const showMin = oyChecked.includes('min');

        if (!showMax && !showMin) {
            oyGroup.classList.add('error');
            oyError.textContent = 'Выберите какое то значение';
            d3.select('svg').selectAll('*').remove();
            return;
        }

        oyGroup.classList.remove('error');
        oyError.textContent = '';

        drawGraph(buildings, {
            ox,
            showMax,
            showMin,
            chartType
        });
    });

    d3.selectAll('input[name="oy"]')
        .on('change', function () {
            d3.select('#oy-group').classed('error', false);
            d3.select('#oy-error').text('');
    });
});