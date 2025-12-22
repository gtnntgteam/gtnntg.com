import React from "react";

interface HelloProps {
    message?: string;
}

class Hello extends React.Component<HelloProps> {
    constructor(props: HelloProps) {
        super(props);
    }
    render() {
        return (
            <>
                <h1>{this.props.message || "No message specified"}</h1>
            </>
        )
    }
}

export default Hello;
