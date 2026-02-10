package com.sales;

import java.io.IOException;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class SaleDeleteDB extends HttpServlet {
    private static final long serialVersionUID = 1L;
    
    protected void doPost(HttpServletRequest request, HttpServletResponse response) throws IOException{

    	String DelID = request.getParameter("material_id");
    	String sqlusername = "root";
        String sqlpassword = "thaiuK@45";
        String sqlurl = "jdbc:mysql://localhost:3306/stocksdb";
        
        
        try {
        	String DeleteQuery = "Delete from sales where material_id="+DelID+";"; 
        	Class.forName("com.mysql.cj.jdbc.Driver");
            Connection con = DriverManager.getConnection(sqlurl,sqlusername,sqlpassword);
            Statement statement = con.createStatement();
            statement.executeUpdate(DeleteQuery);
            statement.close();
            
            con.close();
        	
        }catch(Exception e) {
        	
        }
        
    }
}