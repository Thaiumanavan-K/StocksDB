package com.purchase;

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

public class PurSearchDB extends HttpServlet {
    private static final long serialVersionUID = 1L;
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{
    	String search = request.getParameter("search");
    	System.out.println(search);
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        try {
        	response.setContentType("application/json");
        	String SelectQuery = "SELECT * FROM purchase WHERE material_id LIKE '%"+search+"%' OR material_name like '%"+search+"%' OR bill_number LIKE '%"+search+"%' OR bill_date LIKE '%"+search+"%' OR supplier_name LIKE '%"+search+"%' OR GST_num like '%"+search+"%' OR quantity like '%"+search+"%' OR rate_per_unit like '%"+search+"%' OR taxable_amount like '%"+search+"%' OR CGST_percent like '%"+search+"%' OR CGST_amount like '%"+search+"%' OR SGST_percent like '%"+search+"%' OR SGST_amount like '%"+search+"%' OR total_gst like '%"+search+"%' OR invoice_amount like '%"+search+"%';"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();     
            ResultSet resultSet = statement.executeQuery(SelectQuery);
            List<ArrayList<String>> listOfPurchases = new ArrayList<>();
            while (resultSet.next()) {
            	ArrayList<String> Purchase = new ArrayList<>();       	
            	Purchase.add(resultSet.getString("material_id"));
            	Purchase.add(resultSet.getString("material_name"));
            	Purchase.add(resultSet.getString("bill_number"));
            	Purchase.add(resultSet.getString("bill_date"));
            	Purchase.add(resultSet.getString("supplier_name"));
            	Purchase.add(resultSet.getString("GST_num"));
            	Purchase.add(resultSet.getString("quantity"));
            	Purchase.add(resultSet.getString("rate_per_unit"));
            	Purchase.add(resultSet.getString("taxable_amount"));
            	Purchase.add(resultSet.getString("CGST_percent"));
            	Purchase.add(resultSet.getString("CGST_amount"));
            	Purchase.add(resultSet.getString("SGST_percent"));
            	Purchase.add(resultSet.getString("SGST_amount"));
            	Purchase.add(resultSet.getString("total_gst"));
            	Purchase.add(resultSet.getString("invoice_amount"));           	
            	listOfPurchases.add(Purchase);	
            }
            statement.close();
            con.close();
            Gson gson = new Gson();
            String json = gson.toJson(listOfPurchases);
            System.out.println(json);
            response.getWriter().write(json);       	
        }catch(Exception e) {        	
        }
    }
}