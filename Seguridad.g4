grammar Seguridad;

dsl
    : regla+ accion+ EOF
    ;
regla
    : 'regla'
      ID
      '{'
      'cuando'
      condicion
      'entonces'
      comando
      '}'
    ;
accion
    : 'accion'
      ID
      '{'
      '}'
    ;
condicion
    : accesoNoAutorizado
    | multiplesIntentosFallidos
    | actividadSospechosa
    ;
accesoNoAutorizado
    : 'intentoAccesoFueraHorario'
    ;
multiplesIntentosFallidos
    : 'intentosFallidos'
      '>'
      DIGITO
    ;
actividadSospechosa
    : 'accesoARecursosSensibles'
      'y'
      'noEsAdministrador'
    ;
comando
    : 'agregarUsuarioAListaNegra'
    | 'agregarIPAListaNegra'
    | 'activarMonitoreoDetallado'
    ;
ID
    : [a-zA-Z][a-zA-Z0-9_]*
    ;

DIGITO
    : [0-9]
    ;

WS
    : [ \t\r\n]+ -> skip
    ;
ERROR
    : .
    ;