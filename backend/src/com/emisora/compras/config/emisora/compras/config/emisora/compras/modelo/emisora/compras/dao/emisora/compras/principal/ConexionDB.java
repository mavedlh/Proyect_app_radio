package com.emisora.compras.config;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class ConexionBD {

    private static final String URL_CONEXION = "jdbc:mysql://localhost:3306/emisora_compras_db?useSSL=false&serverTimezone=UTC";
    private static final String USUARIO_BD = "root";
    private static final String CONTRASENA_BD = "";

    public static Connection obtenerConexion() throws SQLException {
        return DriverManager.getConnection(URL_CONEXION, USUARIO_BD, CONTRASENA_BD);
    }
}