package dao;

import config.ConexionBD;
import modelo.Producto;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

public class ProductoDAO {

    // C - Create (Insertar producto)
    public boolean insertarProducto(Producto producto) {
        String sql = "INSERT INTO productos (nombre_producto, precio_unitario, stock_disponible) VALUES (?, ?, ?)";

        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {

            sentencia.setString(1, producto.getNombreProducto());
            sentencia.setDouble(2, producto.getPrecioUnitario());
            sentencia.setInt(3, producto.getStockDisponible());

            return sentencia.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al insertar producto: " + e.getMessage());
            return false;
        }
    }

    // R - Read (Consultar todos los productos)
    public List<Producto> listarProductos() {
        List<Producto> listaProductos = new ArrayList<>();
        String sql = "SELECT id_producto, nombre_producto, precio_unitario, stock_disponible FROM productos";

        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql);
             ResultSet resultado = sentencia.executeQuery()) {

            while (resultado.next()) {
                Producto producto = new Producto(
                        resultado.getInt("id_producto"),
                        resultado.getString("nombre_producto"),
                        resultado.getDouble("precio_unitario"),
                        resultado.getInt("stock_disponible")
                );
                listaProductos.add(producto);
            }
        } catch (SQLException e) {
            System.err.println("Error al consultar productos: " + e.getMessage());
        }

        return listaProductos;
    }

    // U - Update (Actualizar un producto existente)
    public boolean actualizarProducto(Producto producto) {
        String sql = "UPDATE productos SET nombre_producto = ?, precio_unitario = ?, stock_disponible = ? WHERE id_producto = ?";

        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {

            sentencia.setString(1, producto.getNombreProducto());
            sentencia.setDouble(2, producto.getPrecioUnitario());
            sentencia.setInt(3, producto.getStockDisponible());
            sentencia.setInt(4, producto.getIdProducto());

            return sentencia.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al actualizar producto: " + e.getMessage());
            return false;
        }
    }

    // D - Delete (Eliminar un producto por su ID)
    public boolean eliminarProducto(int idProducto) {
        String sql = "DELETE FROM productos WHERE id_producto = ?";

        try (Connection conexion = ConexionBD.obtenerConexion();
             PreparedStatement sentencia = conexion.prepareStatement(sql)) {

            sentencia.setInt(1, idProducto);
            return sentencia.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("Error al eliminar producto: " + e.getMessage());
            return false;
        }
    }
}