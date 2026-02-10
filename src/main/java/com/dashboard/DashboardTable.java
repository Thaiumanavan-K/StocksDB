package com.dashboard;

import com.google.gson.Gson;
import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class DashboardTable extends HttpServlet {
	private static final long serialVersionUID = 1L;

	protected void doPost(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";       
        try {
        	response.setContentType("application/json");
        	String SelectQuery = "select material_id,material_name,invoice_date,buyer_name,invoice_amount from sales order by invoice_date desc limit 7;"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();
            
            ResultSet resultSet = statement.executeQuery(SelectQuery);
            List<ArrayList<String>> listOfSales = new ArrayList<>();
            while (resultSet.next()) {
            	ArrayList<String> Sales = new ArrayList<>();      	
            	Sales.add(resultSet.getString("material_id"));
            	Sales.add(resultSet.getString("material_name"));
            	Sales.add(resultSet.getString("buyer_name"));
            	Sales.add(resultSet.getString("invoice_date"));
            	Sales.add(resultSet.getString("invoice_amount"));	
            	listOfSales.add(Sales);	
            }
            statement.close();
            con.close();
            Gson gson = new Gson();
            String json = gson.toJson(listOfSales);
            response.getWriter().write(json);    	
        }catch(Exception e) {
        	 e.printStackTrace();
             response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR, "Error processing request");
        }

	}

}
