// El código es idéntico al del PDF, pero se incluye aquí para contexto.
class WSClient extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            error: null,
            isLoaded: false,
            msg: ""
        };
        // Referencia a WebSocket
        this.wsocket = null; 
    }

    componentDidMount() {
        // La URL debe coincidir con el endpoint de Node.js/ws
        this.wsocket = new WebSocket("ws://localhost:8080/timer"); 
        
        this.wsocket.onopen = () => console.log("WebSocket connection opened.");
        this.wsocket.onmessage = (evt) => this.onMessage(evt);
        this.wsocket.onerror = (evt) => this.onError(evt);
        this.wsocket.onclose = () => console.log("WebSocket connection closed.");
    }
    
    // Método para manejar mensajes recibidos (idéntico al del PDF)
    onMessage(evt) {
        console.log("In onMessage", evt);
        this.setState({isLoaded: true, msg: evt.data});
    }

    // Método para manejar errores (idéntico al del PDF)
    onError(evt) {
        console.error("In onError", evt);
        this.setState({error: evt});
    }

    // Limpieza al desmontar el componente (buena práctica)
    componentWillUnmount() {
        if (this.wsocket) {
            this.wsocket.close();
        }
    }

    render() {
        // Lógica de renderizado (idéntica al del PDF)
        const {error, isLoaded, msg} = this.state;
        if (error) {
            return <div>Error: {error.message}</div>;
        } else if (!isLoaded) {
            return <div>Loading...</div>;
        } else {
            return (
                <div>
                    <h1>The server status is:</h1>
                    <p>{msg}</p>
                </div>
            );
        }
    }
}

ReactDOM.render(
    <WSClient />,
    document.getElementById('timer')
);