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

public class PurDisplayDB extends HttpServlet {
    private static final long serialVersionUID = 1L;   
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        try {
        	response.setContentType("application/json");
        	String SelectQuery = "select * from purchase order by bill_date desc;"; 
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
            response.getWriter().write(json);       	
        }catch(Exception e) {       	
        }        
    }
}