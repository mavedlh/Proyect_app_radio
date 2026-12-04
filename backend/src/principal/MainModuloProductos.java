package principal;

import dao.ProductoDAO;
import modelo.Producto;
import java.util.List;

public class MainModuloProductos {

    public static void main(String[] args) {
        ProductoDAO productoDAO = new ProductoDAO();

        // 1. Insertar (Create)
        Producto nuevoProducto = new Producto("Camiseta Emisora", 35000.0, 15);
        boolean insertado = productoDAO.insertarProducto(nuevoProducto);
        System.out.println("Producto insertado: " + insertado);

        // 2. Consultar (Read)
        List<Producto> productos = productoDAO.listarProductos();
        System.out.println("\nLista de productos en la base de datos:");
        for (Producto p : productos) {
            System.out.println(p);
        }

        // 3. Actualizar (Update)
        if (!productos.isEmpty()) {
            Producto primero = productos.get(0);
            primero.setPrecioUnitario(38000.0);
            primero.setStockDisponible(12);
            boolean actualizado = productoDAO.actualizarProducto(primero);
            System.out.println("\nProducto actualizado: " + actualizado);
        }

        // 4. Eliminar (Delete) - descomenta esta línea solo cuando quieras probar borrar el ID 1
        // boolean eliminado = productoDAO.eliminarProducto(1);
        // System.out.println("\nProducto eliminado: " + eliminado);
    }
}