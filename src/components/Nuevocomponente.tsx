import React from "react";

type NuevoComponenteProps = {
    mensaje: string;
};

const NuevoComponente: React.FC<NuevoComponenteProps> = ({ mensaje }) => {
    return (
        <div>{mensaje} </div>
    );
}
export default NuevoComponente;