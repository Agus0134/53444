// Generated from Seguridad.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import SeguridadListener from './SeguridadListener.js';
import SeguridadVisitor from './SeguridadVisitor.js';

const serializedATN = [4,1,18,60,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,
2,5,7,5,2,6,7,6,2,7,7,7,1,0,4,0,18,8,0,11,0,12,0,19,1,0,4,0,23,8,0,11,0,
12,0,24,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,2,1,2,1,2,
1,3,1,3,1,3,3,3,46,8,3,1,4,1,4,1,5,1,5,1,5,1,5,1,6,1,6,1,6,1,6,1,7,1,7,1,
7,0,0,8,0,2,4,6,8,10,12,14,0,1,1,0,13,15,55,0,17,1,0,0,0,2,28,1,0,0,0,4,
37,1,0,0,0,6,45,1,0,0,0,8,47,1,0,0,0,10,49,1,0,0,0,12,53,1,0,0,0,14,57,1,
0,0,0,16,18,3,2,1,0,17,16,1,0,0,0,18,19,1,0,0,0,19,17,1,0,0,0,19,20,1,0,
0,0,20,22,1,0,0,0,21,23,3,4,2,0,22,21,1,0,0,0,23,24,1,0,0,0,24,22,1,0,0,
0,24,25,1,0,0,0,25,26,1,0,0,0,26,27,5,0,0,1,27,1,1,0,0,0,28,29,5,1,0,0,29,
30,5,16,0,0,30,31,5,2,0,0,31,32,5,3,0,0,32,33,3,6,3,0,33,34,5,4,0,0,34,35,
3,14,7,0,35,36,5,5,0,0,36,3,1,0,0,0,37,38,5,6,0,0,38,39,5,16,0,0,39,40,5,
2,0,0,40,41,5,5,0,0,41,5,1,0,0,0,42,46,3,8,4,0,43,46,3,10,5,0,44,46,3,12,
6,0,45,42,1,0,0,0,45,43,1,0,0,0,45,44,1,0,0,0,46,7,1,0,0,0,47,48,5,7,0,0,
48,9,1,0,0,0,49,50,5,8,0,0,50,51,5,9,0,0,51,52,5,17,0,0,52,11,1,0,0,0,53,
54,5,10,0,0,54,55,5,11,0,0,55,56,5,12,0,0,56,13,1,0,0,0,57,58,7,0,0,0,58,
15,1,0,0,0,3,19,24,45];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class SeguridadParser extends antlr4.Parser {

    static grammarFileName = "Seguridad.g4";
    static literalNames = [ null, "'regla'", "'{'", "'cuando'", "'entonces'", 
                            "'}'", "'accion'", "'intentoAccesoFueraHorario'", 
                            "'intentosFallidos'", "'>'", "'accesoARecursosSensibles'", 
                            "'y'", "'noEsAdministrador'", "'agregarUsuarioAListaNegra'", 
                            "'agregarIPAListaNegra'", "'activarMonitoreoDetallado'" ];
    static symbolicNames = [ null, null, null, null, null, null, null, null, 
                             null, null, null, null, null, null, null, null, 
                             "ID", "DIGITO", "WS" ];
    static ruleNames = [ "dsl", "regla", "accion", "condicion", "accesoNoAutorizado", 
                         "multiplesIntentosFallidos", "actividadSospechosa", 
                         "comando" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = SeguridadParser.ruleNames;
        this.literalNames = SeguridadParser.literalNames;
        this.symbolicNames = SeguridadParser.symbolicNames;
    }



	dsl() {
	    let localctx = new DslContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, SeguridadParser.RULE_dsl);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 17; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 16;
	            this.regla();
	            this.state = 19; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===1);
	        this.state = 22; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 21;
	            this.accion();
	            this.state = 24; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(_la===6);
	        this.state = 26;
	        this.match(SeguridadParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	regla() {
	    let localctx = new ReglaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, SeguridadParser.RULE_regla);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 28;
	        this.match(SeguridadParser.T__0);
	        this.state = 29;
	        this.match(SeguridadParser.ID);
	        this.state = 30;
	        this.match(SeguridadParser.T__1);
	        this.state = 31;
	        this.match(SeguridadParser.T__2);
	        this.state = 32;
	        this.condicion();
	        this.state = 33;
	        this.match(SeguridadParser.T__3);
	        this.state = 34;
	        this.comando();
	        this.state = 35;
	        this.match(SeguridadParser.T__4);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	accion() {
	    let localctx = new AccionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, SeguridadParser.RULE_accion);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 37;
	        this.match(SeguridadParser.T__5);
	        this.state = 38;
	        this.match(SeguridadParser.ID);
	        this.state = 39;
	        this.match(SeguridadParser.T__1);
	        this.state = 40;
	        this.match(SeguridadParser.T__4);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	condicion() {
	    let localctx = new CondicionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, SeguridadParser.RULE_condicion);
	    try {
	        this.state = 45;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 7:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 42;
	            this.accesoNoAutorizado();
	            break;
	        case 8:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 43;
	            this.multiplesIntentosFallidos();
	            break;
	        case 10:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 44;
	            this.actividadSospechosa();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	accesoNoAutorizado() {
	    let localctx = new AccesoNoAutorizadoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, SeguridadParser.RULE_accesoNoAutorizado);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 47;
	        this.match(SeguridadParser.T__6);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	multiplesIntentosFallidos() {
	    let localctx = new MultiplesIntentosFallidosContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, SeguridadParser.RULE_multiplesIntentosFallidos);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 49;
	        this.match(SeguridadParser.T__7);
	        this.state = 50;
	        this.match(SeguridadParser.T__8);
	        this.state = 51;
	        this.match(SeguridadParser.DIGITO);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	actividadSospechosa() {
	    let localctx = new ActividadSospechosaContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, SeguridadParser.RULE_actividadSospechosa);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 53;
	        this.match(SeguridadParser.T__9);
	        this.state = 54;
	        this.match(SeguridadParser.T__10);
	        this.state = 55;
	        this.match(SeguridadParser.T__11);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	comando() {
	    let localctx = new ComandoContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, SeguridadParser.RULE_comando);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 57;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 57344) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


}

SeguridadParser.EOF = antlr4.Token.EOF;
SeguridadParser.T__0 = 1;
SeguridadParser.T__1 = 2;
SeguridadParser.T__2 = 3;
SeguridadParser.T__3 = 4;
SeguridadParser.T__4 = 5;
SeguridadParser.T__5 = 6;
SeguridadParser.T__6 = 7;
SeguridadParser.T__7 = 8;
SeguridadParser.T__8 = 9;
SeguridadParser.T__9 = 10;
SeguridadParser.T__10 = 11;
SeguridadParser.T__11 = 12;
SeguridadParser.T__12 = 13;
SeguridadParser.T__13 = 14;
SeguridadParser.T__14 = 15;
SeguridadParser.ID = 16;
SeguridadParser.DIGITO = 17;
SeguridadParser.WS = 18;

SeguridadParser.RULE_dsl = 0;
SeguridadParser.RULE_regla = 1;
SeguridadParser.RULE_accion = 2;
SeguridadParser.RULE_condicion = 3;
SeguridadParser.RULE_accesoNoAutorizado = 4;
SeguridadParser.RULE_multiplesIntentosFallidos = 5;
SeguridadParser.RULE_actividadSospechosa = 6;
SeguridadParser.RULE_comando = 7;

class DslContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_dsl;
    }

	EOF() {
	    return this.getToken(SeguridadParser.EOF, 0);
	};

	regla = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ReglaContext);
	    } else {
	        return this.getTypedRuleContext(ReglaContext,i);
	    }
	};

	accion = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(AccionContext);
	    } else {
	        return this.getTypedRuleContext(AccionContext,i);
	    }
	};

	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterDsl(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitDsl(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitDsl(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ReglaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_regla;
    }

	ID() {
	    return this.getToken(SeguridadParser.ID, 0);
	};

	condicion() {
	    return this.getTypedRuleContext(CondicionContext,0);
	};

	comando() {
	    return this.getTypedRuleContext(ComandoContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterRegla(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitRegla(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitRegla(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AccionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_accion;
    }

	ID() {
	    return this.getToken(SeguridadParser.ID, 0);
	};

	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterAccion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitAccion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitAccion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class CondicionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_condicion;
    }

	accesoNoAutorizado() {
	    return this.getTypedRuleContext(AccesoNoAutorizadoContext,0);
	};

	multiplesIntentosFallidos() {
	    return this.getTypedRuleContext(MultiplesIntentosFallidosContext,0);
	};

	actividadSospechosa() {
	    return this.getTypedRuleContext(ActividadSospechosaContext,0);
	};

	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterCondicion(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitCondicion(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitCondicion(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AccesoNoAutorizadoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_accesoNoAutorizado;
    }


	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterAccesoNoAutorizado(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitAccesoNoAutorizado(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitAccesoNoAutorizado(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class MultiplesIntentosFallidosContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_multiplesIntentosFallidos;
    }

	DIGITO() {
	    return this.getToken(SeguridadParser.DIGITO, 0);
	};

	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterMultiplesIntentosFallidos(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitMultiplesIntentosFallidos(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitMultiplesIntentosFallidos(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ActividadSospechosaContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_actividadSospechosa;
    }


	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterActividadSospechosa(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitActividadSospechosa(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitActividadSospechosa(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ComandoContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = SeguridadParser.RULE_comando;
    }


	enterRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.enterComando(this);
		}
	}

	exitRule(listener) {
	    if(listener instanceof SeguridadListener ) {
	        listener.exitComando(this);
		}
	}

	accept(visitor) {
	    if ( visitor instanceof SeguridadVisitor ) {
	        return visitor.visitComando(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}




SeguridadParser.DslContext = DslContext; 
SeguridadParser.ReglaContext = ReglaContext; 
SeguridadParser.AccionContext = AccionContext; 
SeguridadParser.CondicionContext = CondicionContext; 
SeguridadParser.AccesoNoAutorizadoContext = AccesoNoAutorizadoContext; 
SeguridadParser.MultiplesIntentosFallidosContext = MultiplesIntentosFallidosContext; 
SeguridadParser.ActividadSospechosaContext = ActividadSospechosaContext; 
SeguridadParser.ComandoContext = ComandoContext; 
