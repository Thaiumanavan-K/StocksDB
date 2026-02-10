package com.dashboard;

import com.google.gson.Gson;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class DashboardGraph extends HttpServlet {
    private static final long serialVersionUID = 1L;
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";        
        try {
        	response.setContentType("application/json");
        	String SelectQuery = "SELECT MONTH(invoice_date) AS month, SUM(invoice_amount) AS total_amount FROM sales GROUP BY MONTH(invoice_date) order by month ;"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();           
            ResultSet resultSet = statement.executeQuery(SelectQuery);
            List<ArrayList<String>> listOfSales = new ArrayList<>();
            ArrayList<String> Month = new ArrayList<>();
        	ArrayList<String> Amount = new ArrayList<>();
            while (resultSet.next()) {           	
            	Month.add(resultSet.getString("month"));
            	listOfSales.add(Month);
            	Amount.add(resultSet.getString("total_amount"));
            	listOfSales.add(Amount);
            }
            statement.close();
            con.close();
            Gson gson = new Gson();
            String json = gson.toJson(listOfSales);

            response.getWriter().write(json);
            System.out.print(json);
        }catch(Exception e) {        	
        }
    }
}
