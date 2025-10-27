<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\UserModel;
use Exception;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       try{
         $User = UserModel::orderBy('created_at', 'desc')->paginate(10)->through(function($user){
            return[
                'id' => $user->id,
                'username' => $user->username,
                'email' => $user->email,
                'name' => $user->name,
                'citizen_id' =>$user->citizen_id,
                'phone_number' => $user->phone_number
            ];
        });

        return Inertia::render('User/index', [
            'payload' => $User
        ]);
       }catch(\Exception $e){
        return Inertia::render('User/index', [
            'success' => true,
            'statusCode' => '404',
            'message' => 'Failed GET User data',
            'error' => $e->getMessage()
        ]);
       }
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('User/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
    try{
         $data = $request->validate([
        'username' => 'string|required|max:100',
        'password'=> 'string|nullable|max:100',
        'email' => 'email|string|max:100|unique:users,email',
        'name' => 'string|required',
        'phone_number' => 'string|required|max:15',
        'citizen_id' => 'string|required|max:20|unique:users,citizen_id',
        'role' => 'required|in:ADMIN,MEMBER',
     ]);

     $data['password'] = bcrypt($data['password']);

     UserModel::create($data);

     return redirect()->route('users.index')->with([
        'success' => true,
        'statusCode' => ' 201',
        'message' => 'Create User Successfully',
        'payload' => $data
     ]);
    }catch(\Exception $e){
        return redirect()->back()->withErrors(['error' => $e->getMessage()]);

    }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        try{
            $data = UserModel::findOrFail($id);

        if(!$data){
            return Inertia::render('User/show', [
                'success' => false,
                'statusCode' => '404',
                'message' => 'User not Found',
            ]);
        }

          return Inertia::render('User/show', [
                'success' => true,
                'statusCode' => '200',
                'message' => 'GET User Successfully',
                'payload' => $data
            ]);
        }catch(\Exception $e){
          return Inertia::render('User/show', [
                'success' => false,
                'statusCode' => '500',
                'message' => 'Something Went Wrong',
            ]);
        }


    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(UserModel $user)
    {
        return Inertia::render('User/edit', [
            'user' => $user,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
   public function update(Request $request, UserModel $user)
{
    try {
        if (!$user->id) {
            return redirect()->route('users.index')->with([
                'success' => false,
                'statusCode' => '404',
                'message' => 'User Not Found',
            ]);
        }

        $data = $request->validate([
            'username' => 'string|required|max:100',
            'password' => 'string|nullable|min:8|max:100',
            'email' => 'email|string|max:100|unique:users,email,' . $user->id, // Perbaikan disini
            'name' => 'string|required',
            'phone_number' => 'string|required|max:15',
            'citizen_id' => 'string|required|max:20|unique:users,citizen_id,' . $user->id, // Perbaikan disini
            'role' => 'required|in:ADMIN,MEMBER',
        ]);

        // Hanya update password jika diisi
        if (!empty($data['password'])) {
            $data['password'] = bcrypt($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        return redirect()->route('users.index')->with([
            'success' => true,
            'statusCode' => '200',
            'message' => 'Data Updated Successfully',
            'payload' => $user
        ]);

    } catch (\Illuminate\Validation\ValidationException $e) {
        // Redirect kembali ke form edit dengan error
        return redirect()->back()->withErrors($e->errors())->withInput();

    } catch (\Exception $e) {
        return redirect()->route('users.index')->with([
            'success' => false,
            'statusCode' => '500',
            'message' => 'Something Went Wrong: ' . $e->getMessage(),
        ]);
    }
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try{
            $user = UserModel::findOrFail($id);
            if(!$user){
                 return redirect()->route('users.index')->with([
                'success' => false,
                'statusCode' => '404',
                'message' => 'User Not Found',
                ]);
            }

            $user->delete();
             return redirect()->route('users.index')->with([
                'success' => true,
                'statusCode' => 200,
                'message' => 'User deleted successfully.',
            ]);

        }catch(\Exception $e){
             return redirect()->route('users.index')->with([
                'success' => false,
                'statusCode' => '500',
                'message' => 'Something Went Wrong',
                'error' => $e->getMessage()
                ]);
        }
    }
}
