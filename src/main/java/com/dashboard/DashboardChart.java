package com.dashboard;

import com.google.gson.Gson;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class DashboardChart extends HttpServlet {
    private static final long serialVersionUID = 1L;

    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException {
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        try {
            response.setContentType("application/json");
            Class.forName("com.mysql.cj.jdbc.Driver");
            try (Connection con = DriverManager.getConnection(sqlurl, sqlusername, sqlpassword);
                 Statement statement = con.createStatement()) {
                ResultSet resultSet = statement.executeQuery("SELECT (SELECT SUM(invoice_amount) FROM sales) AS sales_amount,(SELECT SUM(invoice_amount) FROM purchase) AS purchase_amount;");
                double salesAmount = 0;
                double purchaseAmount = 0;
                if (resultSet.next()) {
                    salesAmount = resultSet.getDouble("sales_amount");
                    purchaseAmount = resultSet.getDouble("purchase_amount");
                }
                ChartData chartData = new ChartData(salesAmount, purchaseAmount);
                Gson gson = new Gson();
                String jsonResponse = gson.toJson(chartData);
                response.getWriter().write(jsonResponse);
            }
        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }
    private static class ChartData {
        private double salesAmount;
        private double purchaseAmount;

        public ChartData(double salesAmount, double purchaseAmount) {
            this.salesAmount = salesAmount;
            this.purchaseAmount = purchaseAmount;
        }
    }
}
