package modelo;

public class Producto {

    private int idProducto;
    private String nombreProducto;
    private double precioUnitario;
    private int stockDisponible;

    public Producto() {
    }

    public Producto(String nombreProducto, double precioUnitario, int stockDisponible) {
        this.nombreProducto = nombreProducto;
        this.precioUnitario = precioUnitario;
        this.stockDisponible = stockDisponible;
    }

    public Producto(int idProducto, String nombreProducto, double precioUnitario, int stockDisponible) {
        this.idProducto = idProducto;
        this.nombreProducto = nombreProducto;
        this.precioUnitario = precioUnitario;
        this.stockDisponible = stockDisponible;
    }

    public int getIdProducto() {
        return idProducto;
    }

    public void setIdProducto(int idProducto) {
        this.idProducto = idProducto;
    }

    public String getNombreProducto() {
        return nombreProducto;
    }

    public void setNombreProducto(String nombreProducto) {
        this.nombreProducto = nombreProducto;
    }

    public double getPrecioUnitario() {
        return precioUnitario;
    }

    public void setPrecioUnitario(double precioUnitario) {
        this.precioUnitario = precioUnitario;
    }

    public int getStockDisponible() {
        return stockDisponible;
    }

    public void setStockDisponible(int stockDisponible) {
        this.stockDisponible = stockDisponible;
    }

    @Override
    public String toString() {
        return "Producto [ID=" + idProducto
                + ", Nombre=" + nombreProducto
                + ", Precio=$" + precioUnitario
                + ", Stock=" + stockDisponible + "]";
    }
}