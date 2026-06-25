$(document).ready(function(){
    
     const tabla = $('#tablaUsuarios').DataTable({
         
        dom: '<"tabla-superior"f>rt<"tabla-inferior"ip>',

        buttons: [
            {
                extend: 'print',
                title: 'Reporte de Usuarios - Veterinaria Maskot',
                exportOptions: {
                    columns: [0, 1, 2, 3],
                    modifier: {
                        search: 'applied',
                        order: 'applied'
                    }
                }
            }
        ],

        language: {
            search: "Buscar:",
            lengthMenu: "Mostrar _MENU_ registros",
            info: "Mostrando _START_ a _END_ de _TOTAL_ registros",
            infoEmpty: "Mostrando 0 a 0 de 0 registros",
            zeroRecords: "No se encontraron resultados",
            emptyTable: "No hay datos disponibles en la tabla",
            paginate: {
                first: "Primero",
                last: "Último",
                next: "Siguiente",
                previous: "Anterior"
            }
        }
    });


    $('#btnImprimir').on('click', function(){
        tabla.button('.buttons-print').trigger();
    });

});